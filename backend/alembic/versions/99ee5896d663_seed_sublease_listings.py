"""Seed a couple of sample sublease listings for testing."""

import json
from datetime import date, datetime

from alembic import op
import sqlalchemy as sa

revision = "99ee5896d663"
down_revision = "8af12a695298"
branch_labels = None
depends_on = None

POSTER_ID = 6
CAMPUS_ID = 2
LISTING_TYPE = "SUBLEASE"
LISTING_STATUS = "SHOWING"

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
    sa.column("posting_details"),
    sa.column("posted_at", sa.DateTime),
)

# NOTE: "unit_type" is intentionally left untyped, same as "type"/"status" in
# the earlier fake-data migration, so Postgres casts the plain string to the
# real enum column type instead of SQLAlchemy forcing a ::VARCHAR cast.
sublease_details = sa.table(
    "sublease_listing_detail",
    sa.column("listing_id", sa.Integer),
    sa.column("unit_type"),
    sa.column("roommates_remaining", sa.Integer),
    sa.column("furnished", sa.Boolean),
    sa.column("security_deposit", sa.Integer),
    sa.column("sublet_reason", sa.String),
)

# (city, address, bed, bath, sqft, price, description, amenities, posting_details, unit_type,
#  roommates_remaining, furnished, security_deposit, sublet_reason)
LISTINGS = [
    (
        "San Luis Obispo",
        "1248 Cedar St, San Luis Obispo, CA 93401",
        3,
        2,
        1150,
        1200,
        "Sunny private room in a 3BR house a short bike ride from campus. Two laid-back roommates staying for the summer.",
        ["Parking", "Washer/Dryer", "Wi-Fi"],
        {
            "title": "Sunny room at Cedar House",
            "contactName": "Maya R.",
            "email": "maya.sample@example.com",
            "phone": "805-555-0142",
            "showContact": True,
            "students": True,
            "authorized": True,
            "guidelines": True,
        },
        "PRIVATE_ROOM",
        2,
        True,
        600,
        "Studying abroad for the summer quarter.",
    ),
    (
        "San Luis Obispo",
        "845 Olive St, San Luis Obispo, CA 93401",
        1,
        1,
        520,
        1650,
        "Furnished downtown studio available for the summer. Walk to Higuera St and the farmers market.",
        ["Wi-Fi", "Air Conditioning"],
        {
            "title": "Downtown studio for summer",
            "contactName": "Owen L.",
            "email": "owen.sample@example.com",
            "phone": "805-555-0198",
            "showContact": True,
            "students": True,
            "authorized": True,
            "guidelines": True,
        },
        "ENTIRE_UNIT",
        0,
        True,
        None,
        "Home for a summer internship, back in the fall.",
    ),
]


def upgrade() -> None:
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

    for i, (
        city,
        address,
        bed,
        bath,
        sqft,
        price,
        desc,
        amenities,
        posting_details,
        unit_type,
        roommates_remaining,
        furnished,
        security_deposit,
        sublet_reason,
    ) in enumerate(LISTINGS):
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
                available_from=date(2027, 6, 15),
                available_to=date(2027, 9, 1),
                status=LISTING_STATUS,
                address=address,
                description=desc,
                amenities=json.dumps(amenities),
                posting_details=json.dumps(posting_details),
                posted_at=datetime(2026, 12, 1, 9, i),
            )
            .returning(listing.c.id)
        ).scalar_one()

        conn.execute(
            sa.insert(sublease_details).values(
                listing_id=listing_id,
                unit_type=unit_type,
                roommates_remaining=roommates_remaining,
                furnished=furnished,
                security_deposit=security_deposit,
                sublet_reason=sublet_reason,
            )
        )


def downgrade() -> None:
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
            sa.delete(sublease_details).where(sublease_details.c.listing_id.in_(ids))
        )
        conn.execute(sa.delete(listing).where(listing.c.id.in_(ids)))
