"""Fake_DataPt2

Revision ID: 1f249085fc44
Revises: 409923e1719b
Create Date: 2026-11-16 10:53:08.364142

"""

from typing import Sequence, Union
import json
from datetime import date, datetime
from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = "1f249085fc44"
down_revision: Union[str, Sequence[str], None] = "409923e1719b"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


POSTER_ID = 6
CAMPUS_ID = 2
LISTING_TYPE = "RENT"
LISTING_STATUS = "SHOWING"

# NOTE: "type", "status" and "amenities" are intentionally left untyped.
# That way SQLAlchemy doesn't add a ::VARCHAR / ::JSON cast, and Postgres
# converts the plain string to the real column type (enum, json or jsonb).
listing = sa.table(
    "listing",
    sa.column("id", sa.Integer),
    sa.column("poster_id", sa.Integer),
    sa.column("campus", sa.Integer),
    sa.column("city", sa.String),
    sa.column("type"),
    sa.column("bedroom", sa.Integer),
    sa.column("bathroom", sa.Integer),
    sa.column("square_ft", sa.Integer),
    sa.column("price_monthly", sa.Integer),
    sa.column("available_from", sa.Date),
    sa.column("available_to", sa.Date),
    sa.column("status"),
    sa.column("address", sa.String),
    sa.column("description", sa.String),
    sa.column("amenities"),
    sa.column("posted_at", sa.DateTime),
)

realtor_details = sa.table(
    "realtor_listing_details",
    sa.column("listing_id", sa.Integer),
    sa.column("lease_term_mo", sa.Integer),
    sa.column("security_deposit", sa.Integer),
    sa.column("application_fee", sa.Integer),
)

# (city, address, bed, bath, sqft, price, lease_term_mo, description, amenities)
LISTINGS = [
    (
        "Pismo Beach",
        "1305 Bello St, Pismo Beach, CA 93449",
        4,
        2,
        1600,
        4500,
        12,
        "Roomy 4BR with a big deck, great for roommates who love the coast.",
        ["Parking", "Washer/Dryer", "Patio", "Pet Friendly"],
    ),
    (
        "Pismo Beach",
        "240 Cypress St, Pismo Beach, CA 93449",
        2,
        1,
        880,
        2900,
        12,
        "Beach-town 2BR a few blocks from the sand with a shared patio.",
        ["Wi-Fi", "Parking", "Patio"],
    ),
    (
        "San Luis Obispo",
        "275 Santa Rosa St, San Luis Obispo, CA 93405",
        4,
        2,
        1500,
        4400,
        12,
        "Roomy 4BR house with a big living room, great for a group of students.",
        ["Parking", "Washer/Dryer", "Backyard", "Pet Friendly"],
    ),
    (
        "San Luis Obispo",
        "3040 Johnson Ave, San Luis Obispo, CA 93401",
        2,
        2,
        980,
        2900,
        12,
        "Modern 2BR 2BA townhome with an attached garage.",
        ["Wi-Fi", "Parking", "Washer/Dryer", "Air Conditioning"],
    ),
    (
        "Nipomo",
        "620 Tefft St, Nipomo, CA 93444",
        3,
        2,
        1300,
        2800,
        12,
        "Newer 3BR 2BA home in a quiet neighborhood with a two-car garage.",
        ["Parking", "Washer/Dryer", "Backyard"],
    ),
    (
        "Nipomo",
        "1820 Pomeroy Rd, Nipomo, CA 93444",
        3,
        2,
        1400,
        2950,
        12,
        "Spacious 3BR 2BA on a corner lot with RV parking.",
        ["Parking", "Pet Friendly", "Backyard", "Washer/Dryer"],
    ),
    (
        "Nipomo",
        "1480 W Tefft St, Nipomo, CA 93444",
        2,
        1,
        880,
        2100,
        12,
        "Affordable 2BR with a fenced yard, close to shopping.",
        ["Wi-Fi", "Pet Friendly", "Parking"],
    ),
    (
        "San Luis Obispo",
        "689 Marsh St, San Luis Obispo, CA 93401",
        1,
        1,
        520,
        1750,
        6,
        "Compact downtown 1BR above a quiet storefront, steps from restaurants.",
        ["Wi-Fi", "Laundry On-Site"],
    ),
    (
        "Atascadero",
        "1450 San Anselmo Rd, Atascadero, CA 93422",
        2,
        2,
        1000,
        2400,
        12,
        "Quiet 2BR 2BA townhome with a small patio and community laundry.",
        ["Wi-Fi", "Patio", "Laundry On-Site"],
    ),
    (
        "Pismo Beach",
        "870 Oak Park Blvd, Pismo Beach, CA 93449",
        2,
        2,
        1050,
        3000,
        12,
        "Modern 2BR 2BA condo with a community pool and gym.",
        ["Wi-Fi", "Air Conditioning", "Pool", "Gym"],
    ),
    (
        "Nipomo",
        "145 Thompson Ave, Nipomo, CA 93444",
        3,
        2,
        1280,
        2750,
        12,
        "Comfortable 3BR 2BA with a covered patio and a large kitchen.",
        ["Parking", "Washer/Dryer", "Patio"],
    ),
    (
        "Nipomo",
        "2250 Orchard Rd, Nipomo, CA 93444",
        4,
        3,
        1900,
        3600,
        12,
        "Large 4BR 3BA home with a game room and a three-car garage.",
        ["Parking", "Washer/Dryer", "Air Conditioning", "Pet Friendly"],
    ),
    (
        "Atascadero",
        "2415 Sycamore Rd, Atascadero, CA 93422",
        4,
        2,
        1700,
        3400,
        12,
        "Large 4BR family-style home with a big yard and a two-car garage.",
        ["Parking", "Washer/Dryer", "Backyard", "Pet Friendly"],
    ),
    (
        "Pismo Beach",
        "782 Price St, Pismo Beach, CA 93449",
        1,
        1,
        700,
        2300,
        6,
        "Compact 1BR steps from the pier and downtown Pismo.",
        ["Wi-Fi", "Laundry On-Site"],
    ),
    (
        "San Luis Obispo",
        "1234 Foothill Blvd, San Luis Obispo, CA 93405",
        2,
        1,
        850,
        2400,
        12,
        "Bright 2BR near campus with updated kitchen and private patio.",
        ["Wi-Fi", "Parking", "Washer/Dryer"],
    ),
    (
        "Morro Bay",
        "780 Quintana Rd, Morro Bay, CA 93442",
        3,
        2,
        1250,
        3100,
        12,
        "Spacious 3BR 2BA with a garage and a sunny back deck.",
        ["Parking", "Washer/Dryer", "Patio"],
    ),
    (
        "San Luis Obispo",
        "2210 Orcutt Rd, San Luis Obispo, CA 93401",
        2,
        1,
        870,
        2450,
        12,
        "Quiet 2BR apartment with a balcony and community pool.",
        ["Wi-Fi", "Parking", "Pool", "Balcony"],
    ),
    (
        "San Luis Obispo",
        "412 Broad St, San Luis Obispo, CA 93405",
        2,
        1,
        820,
        2350,
        12,
        "Sunny 2BR a short bike ride from campus with a shared courtyard.",
        ["Wi-Fi", "Parking", "Laundry On-Site"],
    ),
    (
        "Nipomo",
        "560 Division St, Nipomo, CA 93444",
        2,
        1,
        900,
        2000,
        12,
        "Quiet 2BR close to schools and grocery stores.",
        ["Wi-Fi", "Parking", "Laundry On-Site"],
    ),
    (
        "Morro Bay",
        "1640 Beach St, Morro Bay, CA 93442",
        2,
        2,
        950,
        2800,
        12,
        "Coastal 2BR 2BA with ocean breezes and a small garden.",
        ["Wi-Fi", "Parking", "Backyard", "Ocean View"],
    ),
    (
        "Morro Bay",
        "1125 Main St, Morro Bay, CA 93442",
        2,
        1,
        860,
        2500,
        12,
        "Cozy 2BR with a peek of Morro Rock from the front window.",
        ["Wi-Fi", "Parking", "Ocean View"],
    ),
    (
        "Nipomo",
        "402 Hill St, Nipomo, CA 93444",
        2,
        2,
        980,
        2300,
        12,
        "Newer 2BR 2BA townhome with a private garage.",
        ["Wi-Fi", "Parking", "Air Conditioning"],
    ),
    (
        "Atascadero",
        "6120 Palma Ave, Atascadero, CA 93422",
        1,
        1,
        640,
        1700,
        6,
        "Affordable 1BR with a private entrance and off-street parking.",
        ["Wi-Fi", "Parking"],
    ),
    (
        "Pismo Beach",
        "75 Placentia Ave, Pismo Beach, CA 93449",
        1,
        1,
        680,
        2400,
        6,
        "Sunny 1BR with a balcony, minutes from Pismo State Beach.",
        ["Wi-Fi", "Balcony", "Parking"],
    ),
    (
        "San Luis Obispo",
        "741 Patricia Dr, San Luis Obispo, CA 93405",
        3,
        1,
        1050,
        3300,
        12,
        "Classic 3BR near Cal Poly with a spacious kitchen and patio.",
        ["Wi-Fi", "Parking", "Patio"],
    ),
    (
        "San Luis Obispo",
        "567 Higuera St, San Luis Obispo, CA 93401",
        1,
        1,
        600,
        1900,
        12,
        "Cozy downtown studio-style 1BR, walkable to shops and the farmers market.",
        ["Wi-Fi", "Air Conditioning"],
    ),
    (
        "Pismo Beach",
        "615 Pomeroy Ave, Pismo Beach, CA 93449",
        3,
        2,
        1300,
        3900,
        12,
        "Bright 3BR 2BA with partial ocean views and a two-car garage.",
        ["Parking", "Washer/Dryer", "Ocean View", "Balcony"],
    ),
    (
        "San Luis Obispo",
        "1925 Laurel Ln, San Luis Obispo, CA 93401",
        3,
        2,
        1250,
        3500,
        12,
        "Bright 3BR 2BA with a fenced yard and plenty of street parking.",
        ["Parking", "Washer/Dryer", "Pet Friendly", "Backyard"],
    ),
    (
        "Atascadero",
        "3980 Capistrano Ave, Atascadero, CA 93422",
        3,
        2,
        1350,
        2850,
        12,
        "Updated 3BR 2BA with a fireplace and an open kitchen.",
        ["Parking", "Washer/Dryer", "Air Conditioning"],
    ),
    (
        "Pismo Beach",
        "101 Shell Beach Rd, Pismo Beach, CA 93449",
        2,
        2,
        1000,
        3200,
        12,
        "Beach-close 2BR 2BA with a sunny balcony.",
        ["Wi-Fi", "Parking", "Balcony", "Ocean View"],
    ),
    (
        "Nipomo",
        "1075 Camino Caballo, Nipomo, CA 93444",
        3,
        2,
        1320,
        2900,
        12,
        "Updated 3BR near the Nipomo Mesa with mountain views.",
        ["Parking", "Washer/Dryer", "Backyard"],
    ),
    (
        "Morro Bay",
        "98 Front St, Morro Bay, CA 93442",
        1,
        1,
        550,
        1950,
        6,
        "Small waterfront-adjacent 1BR, ideal for a solo tenant.",
        ["Wi-Fi", "Air Conditioning"],
    ),
    (
        "Atascadero",
        "5870 Morro Rd, Atascadero, CA 93422",
        2,
        1,
        900,
        2150,
        12,
        "Comfortable 2BR near downtown Atascadero and the Sunken Gardens.",
        ["Wi-Fi", "Parking", "Air Conditioning"],
    ),
    (
        "Atascadero",
        "7890 El Camino Real, Atascadero, CA 93422",
        3,
        2,
        1400,
        2900,
        12,
        "Roomy 3BR 2BA home with a big yard and plenty of storage.",
        ["Parking", "Washer/Dryer", "Pet Friendly", "Backyard"],
    ),
    (
        "San Luis Obispo",
        "890 Mill St, San Luis Obispo, CA 93401",
        3,
        2,
        1200,
        3600,
        12,
        "Spacious 3BR house with a large backyard, great for roommates.",
        ["Parking", "Washer/Dryer", "Pet Friendly", "Backyard"],
    ),
    (
        "San Luis Obispo",
        "1580 Chorro St, San Luis Obispo, CA 93401",
        1,
        1,
        580,
        1850,
        12,
        "Updated 1BR close to downtown with hardwood floors.",
        ["Wi-Fi", "Air Conditioning"],
    ),
    (
        "Atascadero",
        "7300 Portola Rd, Atascadero, CA 93422",
        3,
        2,
        1500,
        3000,
        12,
        "Spacious 3BR on a large lot with room for gardening and pets.",
        ["Parking", "Pet Friendly", "Backyard"],
    ),
    (
        "Nipomo",
        "315 Mallagh Ln, Nipomo, CA 93444",
        1,
        1,
        600,
        1650,
        6,
        "Small 1BR guest-house style unit with a private entrance.",
        ["Wi-Fi", "Parking"],
    ),
    (
        "Pismo Beach",
        "330 Wadsworth Ave, Pismo Beach, CA 93449",
        3,
        1,
        1150,
        3500,
        12,
        "Relaxed 3BR beach bungalow with a fenced yard.",
        ["Parking", "Pet Friendly", "Backyard"],
    ),
    (
        "Morro Bay",
        "325 Kennedy Way, Morro Bay, CA 93442",
        1,
        1,
        600,
        2000,
        6,
        "Bright 1BR a short walk from the Embarcadero and the waterfront.",
        ["Wi-Fi", "Laundry On-Site"],
    ),
    (
        "Atascadero",
        "3321 Traffic Way, Atascadero, CA 93422",
        2,
        1,
        950,
        2200,
        12,
        "Updated 2BR apartment close to Atascadero Lake Park.",
        ["Wi-Fi", "Air Conditioning", "Parking"],
    ),
    (
        "Pismo Beach",
        "1190 Dolliver St, Pismo Beach, CA 93449",
        1,
        1,
        620,
        2200,
        6,
        "Cozy 1BR near the pier with a short-term friendly lease.",
        ["Wi-Fi", "Laundry On-Site"],
    ),
    (
        "Morro Bay",
        "445 Harbor St, Morro Bay, CA 93442",
        1,
        1,
        650,
        2100,
        6,
        "Quiet 1BR near the harbor, perfect for a single tenant.",
        ["Wi-Fi", "Laundry On-Site"],
    ),
    (
        "Morro Bay",
        "210 Morro Bay Blvd, Morro Bay, CA 93442",
        2,
        1,
        900,
        2600,
        12,
        "Charming 2BR a few blocks from the Embarcadero with bay views.",
        ["Wi-Fi", "Parking", "Ocean View"],
    ),
    (
        "Nipomo",
        "890 Willow Rd, Nipomo, CA 93444",
        2,
        1,
        860,
        2050,
        12,
        "Simple 2BR with a shared yard and easy freeway access.",
        ["Wi-Fi", "Parking", "Backyard"],
    ),
    (
        "Morro Bay",
        "512 Shasta Ave, Morro Bay, CA 93442",
        3,
        1,
        1100,
        2750,
        12,
        "Pet-friendly 3BR in a quiet neighborhood near the bay.",
        ["Parking", "Pet Friendly", "Backyard"],
    ),
    (
        "Pismo Beach",
        "55 Ocean View Ave, Pismo Beach, CA 93449",
        4,
        3,
        1800,
        4800,
        12,
        "Large 4BR beach house, ideal for a group of students.",
        ["Parking", "Washer/Dryer", "Patio", "Pet Friendly"],
    ),
    (
        "San Luis Obispo",
        "358 Pacific St, San Luis Obispo, CA 93401",
        2,
        1,
        800,
        2500,
        12,
        "Walkable 2BR near the Amtrak station with updated appliances.",
        ["Wi-Fi", "Air Conditioning", "Washer/Dryer"],
    ),
]


def upgrade() -> None:
    """Upgrade schema."""
    conn = op.get_bind()
    has_seed_rows = conn.execute(
        sa.text("""
            SELECT EXISTS (SELECT 1 FROM users WHERE id = :poster_id)
               AND EXISTS (SELECT 1 FROM campus WHERE id = :campus_id)
        """),
        {"poster_id": POSTER_ID, "campus_id": CAMPUS_ID},
    ).scalar_one()
    if not has_seed_rows:
        return

    for i, (city, address, bed, bath, sqft, price, term, desc, amenities) in enumerate(
        LISTINGS
    ):
        listing_id = conn.execute(
            sa.insert(listing)
            .values(
                poster_id=POSTER_ID,
                campus=CAMPUS_ID,
                city=city,
                type=LISTING_TYPE,
                bedroom=bed,
                bathroom=bath,
                square_ft=sqft,
                price_monthly=price,
                available_from=date(2027, 1 + (i % 6), 1),
                available_to=date(2028, 1 + (i % 6), 1),
                status=LISTING_STATUS,
                address=address,
                description=desc,
                amenities=json.dumps(amenities),
                posted_at=datetime(2026, 11, 16, 10, i),
            )
            .returning(listing.c.id)
        ).scalar_one()

        # RENT listings are realtor listings, so add their detail row too
        conn.execute(
            sa.insert(realtor_details).values(
                listing_id=listing_id,
                lease_term_mo=term,
                security_deposit=price,
                application_fee=50 if i % 2 == 0 else 45,
            )
        )


def downgrade() -> None:
    """Downgrade schema."""
    conn = op.get_bind()
    addresses = [row[1] for row in LISTINGS]

    ids = [
        r[0]
        for r in conn.execute(
            sa.select(listing.c.id).where(listing.c.address.in_(addresses))
        )
    ]
    if ids:
        conn.execute(
            sa.delete(realtor_details).where(realtor_details.c.listing_id.in_(ids))
        )
        conn.execute(sa.delete(listing).where(listing.c.id.in_(ids)))
