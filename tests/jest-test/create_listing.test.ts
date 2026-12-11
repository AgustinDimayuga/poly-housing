// Part III: System Testing
// For this assignment, a system test verifies that multiple parts of your application work together to complete a feature.
// For example, a system test may exercise an API endpoint, its service logic, and its data-access layer.
// At a minimum, it tests two functions/methods that make up one feature.

// Your team must create at least two system tests.

// Examples:

// A request to create a new book loan returns the correct response and stores the loan.
// A user can create a study group and retrieve it through the application API.
// An invalid request returns the expected error status and message.
// A user that doesn't have permissions can not make changes.

// const API_URL = "http://localhost:8000";

const API_URL =
  process.env.TEST_LISTINGS_API_URL ?? "http://127.0.0.1:8000";

const listingData = {
  posterId: 1,
  campus: "Cal Poly SLO",
  city: "San Luis Obispo",
  type: "RENT",
  bedroom: 2,
  bathroom: 1,
  square_ft: 950,
  monthly_price: 2400,
  available_from: "2026-12-01",
  available_to: "2027-11-01",
  status: "SHOWING",
  address: "123 Example Street",
  description: "Two bedroom apartment",
  amenities: ["Laundry", "Parking"]
};

describe("Housing Listings System Tests", () => {
  let listingId: number;

  test("Create a listing and retrieve it", async () => {
    // Step 1: Create a listing
    const createResponse = await fetch(`${API_URL}/listings/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(listingData)
    });
    //console.log("Status:", createResponse.status);
    // console.log(
    //   "Response:",
    //   await createResponse.clone().json()
    // );

    expect(createResponse.status).toBe(200);

    const createdListing = await createResponse.json();

    // // Step 2: Verify the returned listing
    expect(createdListing.city).toBe("San Luis Obispo");
    expect(createdListing.monthly_price).toBe(2400);

    listingId = createdListing.id;

    // // Step 3: Retrieve listings
    const getResponse = await fetch(`${API_URL}/listings/`);

    expect(getResponse.status).toBe(200);

    const { items: listings } = await getResponse.json();

    // Step 4: Verify the listing exists in the database
    const retrievedListing = listings.find(
      (listing: { id: number }) => listing.id === listingId
    );

    expect(retrievedListing).toBeDefined();
    expect(retrievedListing.monthly_price).toBe(2400);
  });

  test("Invalid listing returns an error", async () => {
    // Step 1: Submit an invalid listing
    const response = await fetch(`${API_URL}/listings/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        city: "San Luis Obispo",
        monthly_price: -100
      })
    });

    //   // Step 2: Verify the API rejects the request
    expect(response.status).toBe(422);
  });

  test("Reject listing when poster ID does not exist", async () => {
    const invalidListing = {
      ...listingData,
      posterId: 999999
    };

    const response = await fetch(`${API_URL}/listings/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(invalidListing)
    });

    expect(response.status).toBe(404);

    const result = await response.json();
    expect(result.detail).toBe(
      "Poster ID not found in database"
    );
  });
});

describe("Update Listings", () => {
  let realtor: string;
  let student: string;

  beforeAll(async () => {
    async function signUp(profile: object) {
      const response = await fetch(`${API_URL}/auth/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Listing editor test",
          email: `${crypto.randomUUID()}@example.test`,
          password: crypto.randomUUID(),
          ...profile
        })
      });
      expect(response.status).toBe(201);
      const { access_token } = await response.json();
      return access_token as string;
    }

    realtor = await signUp({
      role: "REALTOR",
      license_num: crypto.randomUUID(),
      license_state: "CA"
    });
    student = await signUp({
      role: "STUDENT",
      grad_year: 2028,
      campus_id: 1
    });
  });

  test.each(["RENT", "SUBLEASE"])(
    "Only the owner can edit a %s post",
    async (type) => {
      const [owner, otherUser] =
        type === "RENT"
          ? [realtor, student]
          : [student, realtor];
      const ownerHeaders = {
        Authorization: `Bearer ${owner}`,
        "Content-Type": "application/json"
      };
      const otherHeaders = {
        Authorization: `Bearer ${otherUser}`,
        "Content-Type": "application/json"
      };
      const sublease =
        type === "SUBLEASE"
          ? {
              unit_type: "PRIVATE_ROOM",
              roommates_remaining: 1,
              furnished: false,
              security_deposit: 300
            }
          : null;
      const postingDetails = {
        title: "Original title",
        phone: "805-555-0100",
        showContact: false,
        students: true,
        authorized: true,
        guidelines: true
      };
      const oldPhoto = `${crypto.randomUUID()}.jpg`;
      const created = await fetch(
        `${API_URL}/listings/publish`,
        {
          method: "POST",
          headers: ownerHeaders,
          body: JSON.stringify({
            ...listingData,
            ...sublease,
            type,
            publish_key: crypto.randomUUID(),
            photo_keys: [oldPhoto],
            posting_details: postingDetails
          })
        }
      );
      expect(created.status).toBe(200);
      const { id } = await created.json();
      const url = `${API_URL}/listings/${id}`;

      try {
        const privateResponse = await fetch(`${url}/edit`, {
          headers: ownerHeaders
        });
        expect(privateResponse.status).toBe(200);
        const editable = await privateResponse.json();
        expect(editable.details.phone).toBe(
          postingDetails.phone
        );
        expect(editable.photo_paths[0]).toContain(oldPhoto);

        const newPhoto = `${crypto.randomUUID()}.png`;
        const payload = {
          ...listingData,
          type,
          status: "APPLICATION",
          monthly_price: 2600.5,
          address: "231 Updated Street",
          description: "Updated apartment description",
          amenities: ["Parking"],
          posting_details: {
            ...postingDetails,
            title: "Updated title"
          },
          upload_key: crypto.randomUUID(),
          photos: [newPhoto, editable.photo_paths[0]],
          sublease: sublease && {
            ...sublease,
            furnished: true,
            roommates_remaining: 2
          }
        };
        const body = JSON.stringify(payload);

        expect(
          (
            await fetch(`${url}/edit`, {
              headers: otherHeaders
            })
          ).status
        ).toBe(404);
        expect(
          (
            await fetch(url, {
              method: "PUT",
              headers: otherHeaders,
              body
            })
          ).status
        ).toBe(404);
        expect(
          (
            await fetch(url, {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body
            })
          ).status
        ).toBe(401);

        const update = await fetch(url, {
          method: "PUT",
          headers: ownerHeaders,
          body
        });
        expect(update.status).toBe(200);
        expect(await update.json()).toEqual({ id });

        const updated = await (await fetch(url)).json();
        expect(updated).toMatchObject({
          address: payload.address,
          description: payload.description,
          status: payload.status,
          monthly_price: payload.monthly_price,
          amenities: payload.amenities,
          details: { title: payload.posting_details.title }
        });
        expect(updated.details).not.toHaveProperty("phone");
        expect(updated.photo_paths[0]).toContain(newPhoto);
        expect(updated.photo_paths[1]).toBe(
          editable.photo_paths[0]
        );
        const updatedEditable = await (
          await fetch(`${url}/edit`, { headers: ownerHeaders })
        ).json();
        expect(updatedEditable.sublease).toEqual(
          payload.sublease
            ? { ...payload.sublease, sublet_reason: null }
            : null
        );

        const mine = await (
          await fetch(`${API_URL}/listings/mine`, {
            headers: ownerHeaders
          })
        ).json();
        expect(mine.listings).toEqual(
          expect.arrayContaining([
            expect.objectContaining({ id })
          ])
        );
      } finally {
        await fetch(url, { method: "DELETE" });
      }
    }
  );
});
