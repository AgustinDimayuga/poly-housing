"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent
} from "react";
import {
  formatDate,
  formatPrice,
  listingHref
} from "../../listings/format";
import {
  amenities,
  rentInclusions
} from "../../posting/fields";
import {
  MAX_PHOTO_BYTES,
  MAX_POSTING_PHOTOS,
  photoExtension
} from "../../posting/photo-files";
import { publishSublease } from "../../subleasings/actions";
import { unitTypes } from "../../subleasings/fields";
import {
  listingStatuses,
  type ListingEdit
} from "../../posting/edit-fields";
import {
  uploadPostingPhotos,
  type FormPhoto
} from "../../posting/upload-photos";
import Bubble from "../bubble";
import Button from "../button";
import Textarea from "../textarea";
import {
  Checkbox,
  Field,
  Icon,
  Section,
  SelectField
} from "../create-posting/form-fields";

const textareaClass = "min-h-28";

export default function CreateSubleaseForm({
  edit
}: {
  edit?: ListingEdit;
}) {
  const [values, setValues] = useState<Record<string, string>>(
    edit?.values ?? {}
  );
  const [photos, setPhotos] = useState<FormPhoto[]>(
    () =>
      edit?.photos.map((path, index) => ({
        path,
        src: `/api/listing-photos/${edit.id}/${index}`,
        name: `Photo ${index + 1}`
      })) ?? []
  );
  const [photoError, setPhotoError] = useState("");
  const [publishError, setPublishError] = useState("");
  const [listingId, setListingId] = useState<number | null>(
    null
  );
  const [publishing, setPublishing] = useState(false);
  const publishingRef = useRef(false);
  const publishKey = useRef<string | null>(null);
  const photoUrls = useRef(new Set<string>());

  useEffect(() => {
    const urls = photoUrls.current;
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
      urls.clear();
    };
  }, []);

  async function handlePublish(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    if (publishingRef.current || listingId !== null) return;

    const formData = new FormData(event.currentTarget);
    publishingRef.current = true;
    setPublishing(true);
    setPublishError("");
    try {
      publishKey.current ??= crypto.randomUUID();
      const newPhotos = photos.filter(
        (photo) => "file" in photo
      );
      const uploadError = await uploadPostingPhotos(
        publishKey.current,
        newPhotos
      );
      if (uploadError) {
        setPublishError(uploadError);
        return;
      }
      const result = await publishSublease(
        formData,
        publishKey.current,
        newPhotos.map((photo) => photo.key),
        edit && {
          id: edit.id,
          photos: photos.map((photo) =>
            "path" in photo ? photo.path : photo.key
          )
        }
      );
      if ("id" in result) setListingId(result.id);
      else setPublishError(result.error);
    } catch {
      setPublishError(
        edit
          ? "Couldn't save your changes. Try again."
          : "The sublease couldn't be posted. Try again."
      );
    } finally {
      publishingRef.current = false;
      setPublishing(false);
    }
  }

  function updateField(
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    const input = event.currentTarget;
    let value = input.value;
    if (
      input instanceof HTMLInputElement &&
      input.type === "checkbox"
    ) {
      value = input.checked ? "yes" : "";
    }
    setValues((current) => ({
      ...current,
      [input.name]: value
    }));
  }

  function field(name: string) {
    return {
      id: name,
      name,
      value: values[name] ?? "",
      onChange: updateField
    };
  }

  function checkbox(name: string) {
    return {
      name,
      value: "yes",
      checked: isChecked(name),
      onChange: updateField
    };
  }

  function isChecked(name: string) {
    return values[name] === "yes";
  }

  function addPhotos(files: FileList) {
    if (publishingRef.current) return;
    const valid = Array.from(files).filter(
      (file) =>
        photoExtension(file.type) &&
        file.size > 0 &&
        file.size <= MAX_PHOTO_BYTES
    );
    const added = valid
      .slice(0, MAX_POSTING_PHOTOS - photos.length)
      .map((file) => {
        const src = URL.createObjectURL(file);
        photoUrls.current.add(src);
        return {
          src,
          name: file.name,
          file,
          key: `${crypto.randomUUID()}.${photoExtension(file.type)}`
        };
      });

    setPhotoError(
      added.length === files.length
        ? ""
        : "Choose up to 10 JPG or PNG photos, each 10 MB or less."
    );
    setPhotos((current) => [...current, ...added]);
  }

  function removePhoto(src: string) {
    if (publishingRef.current) return;
    if (photoUrls.current.delete(src)) URL.revokeObjectURL(src);
    setPhotos((current) =>
      current.filter((photo) => photo.src !== src)
    );
  }

  const title = values.title?.trim() || "Untitled sublease";
  const rent = values.rent
    ? formatPrice(Number(values.rent))
    : "";
  const address = [
    values.address,
    values.city,
    [values.state, values.zip].filter(Boolean).join(" ")
  ]
    .map((part) => part?.trim())
    .filter(Boolean)
    .join(", ");
  const unitTypeLabel = unitTypes.find(
    ([value]) => value === values.unitType
  )?.[1];
  const propertyDetails = [
    unitTypeLabel,
    values.bedrooms === "0"
      ? "Studio"
      : values.bedrooms &&
        `${values.bedrooms} ${values.bedrooms === "1" ? "bed" : "beds"}`,
    values.bathrooms &&
      `${values.bathrooms} ${values.bathrooms === "1" ? "bath" : "baths"}`,
    values.area && `${values.area} sq ft`
  ]
    .filter(Boolean)
    .join(" · ");
  const included = rentInclusions
    .filter(([key]) => isChecked(key))
    .map(([, label]) => label);
  const selectedAmenities = amenities
    .filter(([key]) => isChecked(key))
    .map(([, label]) => label);
  const publicContact = [values.email, values.phone]
    .filter(Boolean)
    .join(" · ");
  const checklist = [
    {
      label: "Required property details entered",
      complete: [
        "title",
        "unitType",
        "address",
        "city",
        "state",
        "zip",
        "bedrooms",
        "bathrooms",
        "description"
      ].every((key) => values[key]?.trim())
    },
    {
      label: "Open to Cal Poly students",
      complete: isChecked("students")
    },
    {
      label: "Move-in and move-out dates set",
      complete: Boolean(values.available && values.leaseEnd)
    },
    {
      label: "Rent and roommate count entered",
      complete: Boolean(
        values.rent && values.roommatesRemaining
      )
    },
    {
      label: "Contact details entered",
      complete: Boolean(
        values.contactName?.trim() &&
        values.phone?.trim() &&
        values.email?.trim()
      )
    }
  ];

  function subleasePreview() {
    return (
      <>
        {photos[0] ? (
          <div className="relative mb-5 aspect-[4/3] overflow-hidden rounded-[1.25rem]">
            <Image
              src={photos[0].src}
              alt={photos[0].name}
              fill
              unoptimized
              sizes="(max-width: 1024px) 90vw, 280px"
              className="object-cover"
            />
          </div>
        ) : (
          <div className="mb-5 rounded-[1.25rem] bg-paper p-8 text-center text-sm text-under-input">
            Add a cover photo
          </div>
        )}
        {isChecked("students") && (
          <span className="rounded-full bg-sand px-3 py-1 text-[11px] font-medium">
            Students welcome
          </span>
        )}
        {rent && (
          <p className="mt-4 text-3xl font-medium tracking-tight">
            {rent}{" "}
            <span className="text-base font-normal text-muted">
              / month
            </span>
          </p>
        )}
        <h3 className="mt-2 text-base font-medium">{title}</h3>
        {address && (
          <p className="mt-1 text-sm text-muted">{address}</p>
        )}
        {propertyDetails && (
          <p className="mt-1 text-sm">{propertyDetails}</p>
        )}
        {values.description?.trim() && (
          <p className="mt-3 line-clamp-3 whitespace-pre-line text-sm text-muted">
            {values.description}
          </p>
        )}
        <div className="mt-5 space-y-2 border-t border-line pt-5 text-sm text-muted">
          <p className="font-medium text-ink">
            {values.available && values.leaseEnd
              ? `${formatDate(values.available)} – ${formatDate(values.leaseEnd)}`
              : "Add move-in and move-out dates"}
          </p>
          {values.roommatesRemaining && (
            <p>
              {values.roommatesRemaining}{" "}
              {values.roommatesRemaining === "1"
                ? "roommate"
                : "roommates"}
            </p>
          )}
          {isChecked("furnished") && <p>Furnished</p>}
          {included.length > 0 && (
            <div className="space-y-1.5">
              <h4 className="font-medium text-ink">
                Included in rent
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {included.map((label) => (
                  <Bubble key={label} variant="Message">
                    {label}
                  </Bubble>
                ))}
              </div>
            </div>
          )}
          {selectedAmenities.length > 0 && (
            <div className="space-y-1.5">
              <h4 className="font-medium text-ink">
                Amenities
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedAmenities.map((label) => (
                  <Bubble key={label} variant="Message">
                    {label}
                  </Bubble>
                ))}
              </div>
            </div>
          )}
          {values.deposit && (
            <p>
              Security deposit ·{" "}
              {formatPrice(Number(values.deposit))}
            </p>
          )}
          {isChecked("showContact") && publicContact && (
            <p className="wrap-anywhere">
              Contact · {publicContact}
            </p>
          )}
        </div>
      </>
    );
  }

  if (listingId !== null && edit) {
    return (
      <div className="shell pt-10 pb-24 md:pt-16">
        <section
          className="surface max-w-lg space-y-4 p-6 sm:p-8"
          role="status">
          <h1 className="text-2xl font-medium tracking-tight">
            Changes saved
          </h1>
          <Link
            href={listingHref(listingId)}
            className="inline-flex h-11 items-center rounded-full bg-ink px-5 text-sm font-medium text-white hover:bg-ink-soft">
            View sublease
          </Link>
        </section>
      </div>
    );
  }

  if (listingId !== null) {
    return (
      <div className="shell pt-10 pb-24 md:pt-16">
        <section
          className="surface max-w-lg space-y-4 p-6 sm:p-8"
          role="status">
          <h1 className="text-2xl font-medium tracking-tight">
            Sublease posted
          </h1>
          <p className="text-muted">
            Sublease #{listingId} is now visible to students on
            PolyHousing.
          </p>
          <Link
            href="/subleasings"
            className="inline-flex h-11 items-center rounded-full bg-ink px-5 text-sm font-medium text-white hover:bg-ink-soft">
            Browse subleases
          </Link>
        </section>
      </div>
    );
  }

  return (
    <div className="shell pt-10 pb-24 md:pt-16">
      {edit ? (
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-4xl font-medium tracking-tight">
            Edit sublease
          </h1>
          <Link
            href={listingHref(edit.id)}
            className="text-sm font-medium underline">
            Back to sublease
          </Link>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow mb-4 text-brand">
                Student to student
              </p>
              <h1 className="text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[1] font-medium tracking-[-0.035em]">
                Hand off your{" "}
                <span className="font-serif font-normal italic">
                  lease.
                </span>
              </h1>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
                Share your room or unit with clear dates, cost
                and roommate details for the student taking it
                over.
              </p>
            </div>
          </div>

          <div className="my-8 flex flex-wrap items-center justify-between gap-3 rounded-full bg-white px-3 py-2.5 pr-6 text-sm ring-1 ring-line ring-inset">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-medium text-[#8a6210]">
                Draft
              </span>
              <span>
                {title} · Your sublease is not posted yet.
              </span>
            </div>
          </div>
        </>
      )}

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
        <form
          className="min-w-0 space-y-6"
          onSubmit={handlePublish}>
          <Section title="Property details">
            {edit && (
              <SelectField
                label="Listing status *"
                {...field("status")}
                required>
                {listingStatuses.map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </SelectField>
            )}
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label="Listing title *"
                placeholder="2-3 Word Description ( Ex: Sunny room on Foothill)"
                {...field("title")}
                required={!edit || Boolean(edit.values.title)}
              />
              <SelectField
                label="Unit type *"
                {...field("unitType")}
                required>
                {unitTypes.map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </SelectField>
            </div>
            <Field
              label="Street address *"
              placeholder="House or unit address"
              {...field("address")}
              autoComplete="street-address"
              required
            />
            <div className="grid gap-5 sm:grid-cols-3">
              <Field
                label="City *"
                placeholder="City"
                {...field("city")}
                autoComplete="address-level2"
                required
              />
              <Field
                label="State *"
                {...field("state")}
                placeholder="State"
                autoComplete="address-level1"
                required={!edit || Boolean(edit.values.state)}
              />
              <Field
                label="ZIP code *"
                {...field("zip")}
                placeholder="Zip"
                autoComplete="postal-code"
                pattern="[0-9]{5}(-[0-9]{4})?"
                required={!edit || Boolean(edit.values.zip)}
              />
              <Field
                label="Bedrooms *"
                {...field("bedrooms")}
                placeholder="# of Bedrooms"
                type="number"
                min="0"
                required
              />
              <Field
                label="Bathrooms *"
                {...field("bathrooms")}
                placeholder="# of Bathrooms"
                type="number"
                min="0.5"
                max="99.5"
                step="0.5"
                required
              />
              <Field
                placeholder="Square feet"
                label="Floor area"
                {...field("area")}
                type="number"
                min="1"
              />
            </div>
            <Textarea
              {...field("description")}
              placeholder="Any other important information you would like to add."
              required={
                !edit || Boolean(edit.values.description)
              }
              className={textareaClass}>
              Describe the room or unit *
            </Textarea>
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3">
              {amenities.map(([key, label]) => (
                <Checkbox key={key} {...checkbox(key)}>
                  {label}
                </Checkbox>
              ))}
              {edit?.extraAmenities.map((label) => (
                <Checkbox
                  key={label}
                  {...checkbox("amenity:" + label)}>
                  {label}
                </Checkbox>
              ))}
            </div>
          </Section>

          <Section title="Photos">
            <p className="text-sm leading-relaxed text-muted">
              {edit
                ? "New photos upload when you save. The first photo is your listing cover."
                : "Photos upload when you post. The first photo becomes your listing cover."}
            </p>
            {photos.length > 0 && (
              <div className="grid grid-cols-3 gap-3">
                {photos.map((photo, index) => (
                  <div
                    key={photo.src}
                    className="group relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-sand">
                    <Image
                      src={photo.src}
                      alt={photo.name}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 28vw, 250px"
                      className="object-cover"
                    />
                    {index === 0 && (
                      <span className="glass absolute bottom-2 left-2 rounded-full px-2.5 py-0.5 text-[11px] font-medium">
                        Cover
                      </span>
                    )}
                    {edit && index > 0 && (
                      <button
                        type="button"
                        disabled={publishing}
                        aria-label={`Make ${photo.name} the cover photo`}
                        className="glass absolute bottom-2 left-2 rounded-full px-2.5 py-0.5 text-[11px] font-medium"
                        onClick={() =>
                          setPhotos((current) => [
                            photo,
                            ...current.filter(
                              ({ src }) => src !== photo.src
                            )
                          ])
                        }>
                        Set as cover
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={publishing}
                      aria-label={`Remove ${photo.name}`}
                      onClick={() => removePhoto(photo.src)}
                      className="glass absolute top-2 right-2 grid size-7 place-items-center rounded-full">
                      <span aria-hidden="true">×</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
            <div
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => {
                event.preventDefault();
                addPhotos(event.dataTransfer.files);
              }}
              className="flex flex-wrap items-center justify-between gap-4 rounded-[1.25rem] border-2 border-dashed border-line p-5">
              <p className="flex items-center gap-3 text-sm text-muted">
                <Icon
                  name="upload"
                  className="size-6 shrink-0 text-brand"
                />
                Drag or choose up to 10 JPG or PNG photos, 10 MB
                each
              </p>
              <input
                id="sublease-photos"
                type="file"
                accept="image/jpeg,image/png"
                multiple
                disabled={publishing}
                className="peer sr-only"
                onChange={(event) => {
                  if (event.currentTarget.files)
                    addPhotos(event.currentTarget.files);
                  event.currentTarget.value = "";
                }}
              />
              <label
                htmlFor="sublease-photos"
                className="inline-flex h-11 cursor-pointer items-center rounded-full bg-white px-5 text-sm font-medium ring-1 ring-line ring-inset hover:bg-sand peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2">
                Add photos
              </label>
            </div>
            {photoError && (
              <p role="alert" className="text-sm text-ink">
                {photoError}
              </p>
            )}
            {photos.length > 0 && (
              <p className="text-xs text-muted">
                First photo shown as cover · {photos.length}{" "}
                {photos.length === 1 ? "photo" : "photos"} added
              </p>
            )}
          </Section>

          <Section title="Sublease details">
            <div className="rounded-[1.25rem] bg-paper p-5">
              <Checkbox
                {...checkbox("students")}
                required={
                  !edit || Boolean(edit.values.students)
                }>
                This sublease is open to other Cal Poly
                students. *
              </Checkbox>
              <p className="mt-1 ml-6.5 text-xs text-muted">
                Student eligibility is required to post on
                PolyHousing.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label="Move-in date *"
                {...field("available")}
                type="date"
                required
              />
              <Field
                label="Move-out date *"
                {...field("leaseEnd")}
                type="date"
                min={values.available}
                required={
                  !edit || Boolean(edit.values.leaseEnd)
                }
              />
              <Field
                label="Roommates remaining *"
                placeholder="How many spots are left"
                {...field("roommatesRemaining")}
                type="number"
                min="0"
                required
              />
              <div className="flex items-end pb-3">
                <Checkbox {...checkbox("furnished")}>
                  Room / unit is furnished
                </Checkbox>
              </div>
            </div>
            <Textarea
              {...field("subletReason")}
              className={textareaClass}
              placeholder="Optional - e.g. studying abroad, internship, graduating early">
              Why are you subletting?
            </Textarea>
            <Textarea
              {...field("requirements")}
              className={textareaClass}
              placeholder="Other sublease requirements">
              Application & sublease requirements
            </Textarea>
          </Section>

          <Section title="Rent & costs">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label="Monthly rent *"
                placeholder="$"
                {...field("rent")}
                type="number"
                min="0"
                step="0.01"
                required
              />
              <Field
                label="Security deposit"
                placeholder="$"
                {...field("deposit")}
                type="number"
                min="0"
                step="0.01"
              />
            </div>
            <div className="space-y-4 border-t border-line pt-6">
              <h3 className="text-base font-medium">
                What’s included in rent?
              </h3>
              <p className="text-sm text-muted">
                Checked items are included. Enter monthly
                estimates for items paid separately.
              </p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3">
                {rentInclusions.map(([key, label]) => (
                  <Checkbox key={key} {...checkbox(key)}>
                    {label}
                  </Checkbox>
                ))}
                {edit?.extraRentInclusions.map((label) => (
                  <Checkbox
                    key={label}
                    {...checkbox("inclusion:" + label)}>
                    {label}
                  </Checkbox>
                ))}
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label="Electricity & gas · monthly estimate"
                {...field("electricityEstimate")}
              />
              <Field
                label="Internet · monthly estimate"
                {...field("internetEstimate")}
              />
              <Field
                label="Other required expense"
                {...field("insurance")}
              />
              <Field
                label="Other recurring fees"
                {...field("recurring")}
              />
            </div>
            <Textarea
              {...field("costNotes")}
              className={textareaClass}>
              Cost notes for the next student
            </Textarea>
          </Section>

          <Section title="Contact details">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label="Contact name *"
                {...field("contactName")}
                autoComplete="name"
                required={
                  !edit || Boolean(edit.values.contactName)
                }
              />
              <Field
                label="Phone number *"
                {...field("phone")}
                type="tel"
                autoComplete="tel"
                required={!edit || Boolean(edit.values.phone)}
              />
            </div>
            <Field
              label="Contact email *"
              {...field("email")}
              type="email"
              autoComplete="email"
              required={!edit || Boolean(edit.values.email)}
            />
            <SelectField
              label="Preferred contact method"
              {...field("contactMethod")}>
              {["PolyHousing message", "Email", "Phone"].map(
                (item) => (
                  <option key={item}>{item}</option>
                )
              )}
            </SelectField>
            <div className="space-y-3">
              <Checkbox {...checkbox("showContact")}>
                Show my email and phone on the listing
              </Checkbox>
              <p className="text-xs leading-5 text-muted">
                Students can send inquiries from your listing.
                Only share contact details you want publicly
                visible.
              </p>
            </div>
          </Section>

          <section
            className="surface space-y-4 p-6 sm:p-8"
            aria-label="Review and post">
            <Checkbox
              {...checkbox("authorized")}
              required={
                !edit || Boolean(edit.values.authorized)
              }>
              I’m authorized to sublet this space and the
              information above is accurate. *
            </Checkbox>
            <Checkbox
              {...checkbox("guidelines")}
              required={
                !edit || Boolean(edit.values.guidelines)
              }>
              I agree to the sublease guidelines and will
              coordinate the handoff responsibly. *
            </Checkbox>
            {publishError && (
              <p role="alert" className="text-sm text-red-700">
                {publishError}
              </p>
            )}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <p className="text-xs text-muted">
                * Required field
              </p>
              <div className="flex gap-3">
                <a
                  href="#sublease-preview"
                  className="inline-flex h-11 items-center rounded-full bg-white px-5 text-sm font-medium ring-1 ring-line ring-inset hover:bg-sand">
                  Preview listing
                </a>
                <Button type="submit" loading={publishing}>
                  {!publishing && <Icon name="arrow" />}{" "}
                  {publishing
                    ? edit
                      ? "Saving…"
                      : "Posting…"
                    : edit
                      ? "Save changes"
                      : "Post sublease"}
                </Button>
              </div>
            </div>
          </section>
        </form>

        <aside className="space-y-5 lg:sticky lg:top-24">
          <section
            id="sublease-preview"
            tabIndex={-1}
            className="surface scroll-mt-24 p-6">
            <h2 className="mb-5 text-xl font-medium tracking-tight">
              Your sublease preview
            </h2>
            {subleasePreview()}
          </section>
          <section className="surface p-6">
            <h2 className="mb-5 text-base font-medium">
              Before you post
            </h2>
            <ul className="space-y-4">
              {checklist.map(({ label, complete }) => (
                <li
                  key={label}
                  className="flex items-center gap-3 text-sm">
                  <span
                    className={`grid size-5 shrink-0 place-items-center rounded-full ${complete ? "bg-brand text-white" : "ring-1 ring-line ring-inset"}`}>
                    {complete && (
                      <Icon name="check" className="size-3" />
                    )}
                  </span>
                  <span className="sr-only">
                    {complete ? "Complete: " : "Pending: "}
                  </span>
                  {label}
                </li>
              ))}
            </ul>
          </section>
          <section className="space-y-3 rounded-[1.75rem] bg-forest p-6 text-white">
            <Icon name="bulb" className="size-6 text-accent" />
            <h2 className="text-base font-medium">
              Be upfront about the handoff.
            </h2>
            <p className="text-sm leading-relaxed text-white/65">
              Clear dates, cost and the reason you&rsquo;re
              subletting help the next student decide quickly.
            </p>
          </section>
          <p className="px-2 text-xs leading-5 text-muted">
            Need help? Review the required details in the
            checklist above.
          </p>
        </aside>
      </div>
    </div>
  );
}
