import re
from datetime import date, datetime
from typing import Annotated, Literal
from uuid import UUID

import sqlalchemy
from fastapi import APIRouter, Depends, HTTPException, Path, Query
from pydantic import BaseModel, Field, StringConstraints, model_validator
from sqlalchemy import JSON
from sqlalchemy.engine import Connection, RowMapping

from app import db
from app.model import Role, TokenData
from app.user_helper import get_token_data

# from datetime import date (Talk to team about this)
router = APIRouter(prefix="/listings", tags=["listings"])


class ListingContent(BaseModel):
    city: str
    type: str
    bedroom: int
    bathroom: float = Field(allow_inf_nan=False)
    square_ft: int | None
    monthly_price: float = Field(allow_inf_nan=False)
    available_from: date
    available_to: date | None
    status: str
    address: str
    description: str
    amenities: list[str]


class ListingFields(ListingContent):
    campus: str


class Listing(ListingFields):
    id: int | None = None
    posterId: int
    photo_paths: list[str] = Field(default_factory=list)


class ListingDetail(Listing):
    details: dict[str, str | bool | list[str]] = Field(default_factory=dict)


def public_posting_details(details: dict | None) -> dict[str, str | bool | list[str]]:
    details = details or {}
    text_fields = (
        "title",
        "propertyType",
        "state",
        "zip",
        "leaseLength",
        "residents",
        "requirements",
        "deposit",
        "applicationFee",
        "electricityEstimate",
        "internetEstimate",
        "insurance",
        "recurring",
        "costNotes",
    )
    if details.get("showContact") is True:
        text_fields += ("contactName", "role", "business", "email", "phone")

    public: dict[str, str | bool | list[str]] = {
        key: details[key].strip()
        for key in text_fields
        if isinstance(details.get(key), str) and details[key].strip()
    }
    for key in ("students", "cosigners", "flexible"):
        if details.get(key) is True:
            public[key] = True
    inclusions = details.get("rentInclusions")
    if isinstance(inclusions, list):
        public["rentInclusions"] = list(
            dict.fromkeys(
                item for item in inclusions if isinstance(item, str) and item.strip()
            )
        )
    return public


PHOTO_KEY_PATTERN = re.compile(
    r"^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(jpg|png)$"
)
PhotoKey = Annotated[str, StringConstraints(pattern=PHOTO_KEY_PATTERN.pattern)]


class PublishRentListing(ListingFields):
    type: Literal["RENT"]
    status: Literal["SHOWING"]
    publish_key: UUID
    posting_details: dict[str, str | bool | list[str]]
    photo_keys: list[PhotoKey] = Field(default_factory=list, max_length=10)


class SubleaseDetails(BaseModel):
    unit_type: Literal["PRIVATE_ROOM", "SHARED_ROOM", "ENTIRE_UNIT"]
    roommates_remaining: int = Field(ge=0)
    furnished: bool
    security_deposit: float | None = Field(default=None, ge=0)
    sublet_reason: str | None = None


class PublishSubleaseListing(ListingFields, SubleaseDetails):
    type: Literal["SUBLEASE"]
    status: Literal["SHOWING"]
    publish_key: UUID
    posting_details: dict[str, str | bool | list[str]]
    photo_keys: list[PhotoKey] = Field(default_factory=list, max_length=10)


PublishListing = Annotated[
    PublishRentListing | PublishSubleaseListing,
    Field(discriminator="type"),
]


class EditableListing(ListingDetail):
    sublease: SubleaseDetails | None = None


class UpdateListing(ListingContent):
    type: Literal["RENT", "SUBLEASE"]
    status: Literal["SHOWING", "APPLICATION", "PENDING"]
    posting_details: dict[str, str | bool | list[str]]
    upload_key: UUID
    photos: list[str] = Field(max_length=10)
    sublease: SubleaseDetails | None = None

    @model_validator(mode="after")
    def validate_sublease(self):
        if (self.type == "SUBLEASE") != (self.sublease is not None):
            raise ValueError("Provide sublease details for a sublease.")
        return self


""" Should we lowercase the campus names to avoid databse query errors?"""


@router.post("/", response_model=Listing)
def create_listing(listing: Listing) -> Listing:
    listing_id = insert_listing(listing, listing.posterId)
    return listing.model_copy(update={"id": listing_id, "photo_paths": []})


@router.post("/publish")
def publish_listing(
    listing: PublishListing,
    token: Annotated[TokenData, Depends(get_token_data)],
) -> dict[str, int]:
    if isinstance(listing, PublishRentListing):
        if token.role != Role.REALTOR:
            raise HTTPException(
                status_code=403,
                detail="Only realtor accounts can post rentals.",
            )
    elif token.role != Role.STUDENT:
        raise HTTPException(
            status_code=403,
            detail="Only student accounts can post subleases.",
        )
    confirmations = ("students", "authorized", "guidelines")
    if not all(listing.posting_details.get(key) is True for key in confirmations):
        raise HTTPException(
            status_code=422,
            detail="Confirm the listing requirements before publishing.",
        )
    if len(set(listing.photo_keys)) != len(listing.photo_keys):
        raise HTTPException(status_code=422, detail="Listing photos must be unique.")
    details = {
        **listing.posting_details,
        "photoPaths": [
            f"listings/{token.sub}/{listing.publish_key}/{key}"
            for key in listing.photo_keys
        ],
    }
    listing_id = insert_listing(listing, token.sub, listing.publish_key, details)
    return {"id": listing_id}


def upsert_sublease_detail(
    connection: Connection, listing_id: int, listing: SubleaseDetails
) -> None:
    connection.execute(
        sqlalchemy.text("""
            INSERT INTO sublease_listing_detail
                (listing_id, unit_type, roommates_remaining, furnished, security_deposit, sublet_reason)
            VALUES (:listing_id, :unit_type, :roommates_remaining, :furnished, :security_deposit, :sublet_reason)
            ON CONFLICT (listing_id) DO UPDATE SET
                unit_type = EXCLUDED.unit_type,
                roommates_remaining = EXCLUDED.roommates_remaining,
                furnished = EXCLUDED.furnished,
                security_deposit = EXCLUDED.security_deposit,
                sublet_reason = EXCLUDED.sublet_reason
        """),
        {
            "listing_id": listing_id,
            "unit_type": listing.unit_type,
            "roommates_remaining": listing.roommates_remaining,
            "furnished": listing.furnished,
            "security_deposit": listing.security_deposit,
            "sublet_reason": listing.sublet_reason,
        },
    )


def validate_listing_content(listing: ListingContent) -> None:
    if listing.bedroom < 0:
        raise HTTPException(status_code=422, detail="invalid bedroom number")
    if listing.bathroom <= 0:
        raise HTTPException(status_code=422, detail="invalid bathroom number")
    if listing.square_ft is not None and listing.square_ft <= 0:
        raise HTTPException(status_code=422, detail="invalid square footage")
    if listing.monthly_price < 0:
        raise HTTPException(status_code=422, detail="invalid monthly price")
    if (
        listing.available_to is not None
        and listing.available_from >= listing.available_to
    ):
        raise HTTPException(status_code=422, detail="invalid date range for listing")


def insert_listing(
    listing: ListingFields,
    poster_id: int,
    publish_key: UUID | None = None,
    posting_details: dict[str, str | bool | list[str]] | None = None,
) -> int:
    validate_listing_content(listing)

    with db.engine.begin() as connection:
        campus = connection.execute(
            sqlalchemy.text("""
                SELECT id
                FROM campus
                WHERE campus.campus = :name
                """),
            {"name": listing.campus},
        ).scalar_one_or_none()

        if campus is None:
            raise HTTPException(status_code=404, detail="Campus not found in database")

        existing_user = connection.execute(
            sqlalchemy.text("""
                SELECT id
                FROM users
                where users.id = :poster_id
                """),
            {"poster_id": poster_id},
        ).scalar_one_or_none()

        if existing_user is None:
            raise HTTPException(
                status_code=404, detail="Poster ID not found in database"
            )

        listing_id = connection.execute(
            sqlalchemy.text("""
                    INSERT INTO listing (poster_id, campus, city, type, bedroom, bathroom, square_ft,
                    price_monthly, available_from, available_to, status, address, description, amenities,
                    publish_key, posting_details)
                    VALUES (:poster_id, :campus, :city, :type, :bedroom, :bathroom, :square_ft,
                    :price_monthly, :available_from, :available_to, :status, :address, :description, :amenities,
                    :publish_key, :posting_details)
                    ON CONFLICT ON CONSTRAINT uq_listing_poster_publish_key DO NOTHING
                    RETURNING id
                """).bindparams(
                sqlalchemy.bindparam("amenities", type_=JSON),
                sqlalchemy.bindparam("posting_details", type_=JSON(none_as_null=True)),
            ),
            {
                "poster_id": poster_id,
                "campus": campus,
                "city": listing.city,
                "type": listing.type,
                "bedroom": listing.bedroom,
                "bathroom": listing.bathroom,
                "square_ft": listing.square_ft,
                "price_monthly": listing.monthly_price,
                "available_from": listing.available_from,
                "available_to": listing.available_to,
                "status": listing.status,
                "address": listing.address,
                "description": listing.description,
                "amenities": listing.amenities,
                "publish_key": publish_key,
                "posting_details": posting_details,
            },
        ).scalar_one_or_none()
        if listing_id is None:
            return connection.execute(
                sqlalchemy.text("""
                    SELECT id FROM listing
                    WHERE poster_id = :poster_id AND publish_key = :publish_key
                """),
                {"poster_id": poster_id, "publish_key": publish_key},
            ).scalar_one()
        if isinstance(listing, PublishSubleaseListing):
            upsert_sublease_detail(connection, listing_id, listing)
        return listing_id


class ListingsPage(BaseModel):
    items: list[Listing]
    total: int


LISTING_SORTS = {
    "recent": "listing.posted_at DESC",
    "price_asc": "listing.price_monthly ASC",
    "price_desc": "listing.price_monthly DESC",
    "move_in": "listing.available_from ASC",
}

# Older seed listings were written with a free-text amenities vocabulary that
# predates the posting form's canonical labels (see app/posting/fields.ts on
# the frontend). Expand each canonical label to every known synonym so the
# filter still matches that older data instead of only exact-matching listings
# created through the current posting form.
AMENITY_SYNONYMS = {
    "In-unit laundry": ["In-unit laundry", "Washer/Dryer", "Laundry On-Site"],
    "Parking": ["Parking"],
    "Pets allowed": ["Pets allowed", "Pet Friendly"],
}


@router.get("/", response_model=ListingsPage)
def list_listings(
    min_price: int | None = None,
    max_price: int | None = None,
    bedrooms: int | None = None,
    bathrooms: float | None = None,
    min_sqft: int | None = None,
    max_sqft: int | None = None,
    property_type: Annotated[list[str] | None, Query(alias="type")] = None,
    amenities: Annotated[list[str] | None, Query()] = None,
    move_in: date | None = None,
    search: str | None = None,
    sort: Literal["recent", "price_asc", "price_desc", "move_in"] = "recent",
    page: int = Query(1, ge=1),
    page_size: int = Query(12, ge=1, le=100),
):
    conditions = ["listing.type = 'RENT'"]
    query_params = {}

    if min_price is not None:
        conditions.append("listing.price_monthly >= :min_price")
        query_params["min_price"] = min_price

    if max_price is not None:
        conditions.append("listing.price_monthly <= :max_price")
        query_params["max_price"] = max_price
    if bedrooms is not None:
        conditions.append("listing.bedroom >= :bedrooms")
        query_params["bedrooms"] = bedrooms
    if bathrooms is not None:
        conditions.append("listing.bathroom >= :bathrooms")
        query_params["bathrooms"] = bathrooms
    if min_sqft is not None:
        conditions.append("listing.square_ft >= :min_sqft")
        query_params["min_sqft"] = min_sqft
    if max_sqft is not None:
        conditions.append("listing.square_ft <= :max_sqft")
        query_params["max_sqft"] = max_sqft
    if property_type:
        type_conditions = []
        other_types = [t for t in property_type if t != "Studio"]
        if other_types:
            type_conditions.append(
                "listing.posting_details->>'propertyType' = ANY(:property_types)"
            )
            query_params["property_types"] = other_types
        if "Studio" in property_type:
            type_conditions.append("listing.bedroom = 0")
        conditions.append(f"({' OR '.join(type_conditions)})")
    if amenities:
        expanded_amenities = [
            synonym
            for value in amenities
            for synonym in AMENITY_SYNONYMS.get(value, [value])
        ]
        conditions.append(
            "EXISTS ("
            "SELECT 1 FROM jsonb_array_elements_text(listing.amenities) amenity "
            "WHERE amenity = ANY(:amenities)"
            ")"
        )
        query_params["amenities"] = expanded_amenities
    if move_in is not None:
        conditions.append(
            "listing.available_from <= :move_in AND "
            "(listing.available_to IS NULL OR listing.available_to > :move_in)"
        )
        query_params["move_in"] = move_in
    if search is not None and search.strip():
        conditions.append(
            "(listing.city ILIKE :search ESCAPE '\\' OR "
            "listing.address ILIKE :search ESCAPE '\\' OR "
            "campus.campus ILIKE :search ESCAPE '\\')"
        )
        escaped = (
            search.strip()
            .replace("\\", "\\\\")
            .replace("%", "\\%")
            .replace("_", "\\_")
        )
        query_params["search"] = f"%{escaped}%"

    where_clause = f"WHERE {' AND '.join(conditions)}" if conditions else ""

    count_query = f"""
        SELECT count(*)
        FROM listing
        JOIN campus ON campus.id = listing.campus
        {where_clause}
    """

    query = f"""
        SELECT listing.*, campus.campus
        FROM listing
        JOIN campus ON campus.id = listing.campus
        {where_clause}
        ORDER BY {LISTING_SORTS[sort]}
        LIMIT :limit OFFSET :offset
    """

    with db.engine.begin() as connection:
        total = connection.execute(
            sqlalchemy.text(count_query), query_params
        ).scalar_one()
        listings = (
            connection.execute(
                sqlalchemy.text(query),
                {**query_params, "limit": page_size, "offset": (page - 1) * page_size},
            )
            .mappings()
            .all()
        )

        return ListingsPage(
            items=[listing_from_row(listing) for listing in listings],
            total=total,
        )


def listing_from_row(listing: RowMapping, *, campus: str | None = None) -> Listing:
    return Listing(
        id=listing["id"],
        posterId=listing["poster_id"],
        campus=campus if campus is not None else listing["campus"],
        city=listing["city"],
        type=listing["type"],
        bedroom=listing["bedroom"],
        bathroom=listing["bathroom"],
        square_ft=listing["square_ft"],
        monthly_price=listing["price_monthly"],
        available_from=listing["available_from"],
        available_to=listing["available_to"],
        status=listing["status"],
        address=listing["address"],
        description=listing["description"],
        amenities=listing["amenities"] or [],
        photo_paths=(listing["posting_details"] or {}).get("photoPaths", []),
    )


class SubleaseListing(BaseModel):
    id: int
    title: str
    posterName: str
    campus: str
    city: str
    address: str
    bedroom: int
    bathroom: float
    square_ft: int | None
    monthly_price: float
    available_from: date
    available_to: date | None
    description: str
    amenities: list[str]
    unit_type: Literal["PRIVATE_ROOM", "SHARED_ROOM", "ENTIRE_UNIT"]
    roommates_remaining: int
    furnished: bool
    security_deposit: float | None
    sublet_reason: str | None
    photo_paths: list[str] = Field(default_factory=list)


class SubleasesPage(BaseModel):
    items: list[SubleaseListing]
    total: int


def sublease_from_row(row: RowMapping) -> SubleaseListing:
    details = row["posting_details"] or {}
    return SubleaseListing(
        id=row["id"],
        title=details.get("title") or row["address"],
        posterName=row["poster_name"],
        campus=row["campus"],
        city=row["city"],
        address=row["address"],
        bedroom=row["bedroom"],
        bathroom=row["bathroom"],
        square_ft=row["square_ft"],
        monthly_price=row["price_monthly"],
        available_from=row["available_from"],
        available_to=row["available_to"],
        description=row["description"],
        amenities=row["amenities"] or [],
        unit_type=row["unit_type"],
        roommates_remaining=row["roommates_remaining"],
        furnished=row["furnished"],
        security_deposit=row["security_deposit"],
        sublet_reason=row["sublet_reason"],
        photo_paths=details.get("photoPaths", []),
    )


SUBLEASE_SORTS = {
    "recent": "listing.posted_at DESC",
    "price_asc": "listing.price_monthly ASC",
    "price_desc": "listing.price_monthly DESC",
    "move_in": "listing.available_from ASC",
}


@router.get("/subleases", response_model=SubleasesPage)
def get_subleases(
    max_price: float | None = None,
    home_type: Literal["room", "entire"] | None = None,
    bedrooms: int | None = None,
    furnished: bool | None = None,
    term_start: date | None = None,
    term_end: date | None = None,
    amenities: Annotated[list[str] | None, Query()] = None,
    search: str | None = None,
    sort: Literal["recent", "price_asc", "price_desc", "move_in"] = "recent",
    page: int = Query(1, ge=1),
    page_size: int = Query(12, ge=1, le=100),
):
    conditions = ["listing.type = 'SUBLEASE'", "listing.status = 'SHOWING'"]
    query_params: dict[str, object] = {}

    if max_price is not None:
        conditions.append("listing.price_monthly <= :max_price")
        query_params["max_price"] = max_price
    if home_type == "room":
        conditions.append(
            "sublease_listing_detail.unit_type IN ('PRIVATE_ROOM', 'SHARED_ROOM')"
        )
    elif home_type == "entire":
        conditions.append("sublease_listing_detail.unit_type = 'ENTIRE_UNIT'")
    if bedrooms is not None:
        conditions.append("listing.bedroom >= :bedrooms")
        query_params["bedrooms"] = bedrooms
    if furnished is True:
        conditions.append("sublease_listing_detail.furnished IS TRUE")
    if term_start is not None and term_end is not None:
        conditions.append(
            "listing.available_from <= :term_end AND "
            "(listing.available_to IS NULL OR listing.available_to >= :term_start)"
        )
        query_params["term_start"] = term_start
        query_params["term_end"] = term_end
    if search is not None and search.strip():
        conditions.append(
            "(listing.city ILIKE :search ESCAPE '\\' OR "
            "listing.address ILIKE :search ESCAPE '\\' OR "
            "campus.campus ILIKE :search ESCAPE '\\')"
        )
        escaped = (
            search.strip()
            .replace("\\", "\\\\")
            .replace("%", "\\%")
            .replace("_", "\\_")
        )
        query_params["search"] = f"%{escaped}%"

    query = f"""
        SELECT listing.*, campus.campus, users.name AS poster_name,
               sublease_listing_detail.unit_type,
               sublease_listing_detail.roommates_remaining,
               sublease_listing_detail.furnished,
               sublease_listing_detail.security_deposit,
               sublease_listing_detail.sublet_reason
        FROM listing
        JOIN sublease_listing_detail ON sublease_listing_detail.listing_id = listing.id
        JOIN campus ON campus.id = listing.campus
        JOIN users ON users.id = listing.poster_id
        WHERE {" AND ".join(conditions)}
        ORDER BY {SUBLEASE_SORTS[sort]}
    """

    with db.engine.begin() as connection:
        rows = connection.execute(sqlalchemy.text(query), query_params).mappings().all()

        results = [sublease_from_row(row) for row in rows]
        if amenities:
            wanted = set(amenities)
            results = [
                result
                for result in results
                if wanted & set(result.amenities)
            ]

        total = len(results)
        start = (page - 1) * page_size
        return SubleasesPage(items=results[start : start + page_size], total=total)


class MyListingSummary(BaseModel):
    id: int
    title: str
    address: str
    city: str
    campus: str
    type: str
    status: str
    monthly_price: float
    bedroom: int
    bathroom: float
    available_from: date
    available_to: date | None
    posted_at: datetime
    photo_paths: list[str] = Field(default_factory=list)
    saved_count: int
    review_count: int
    avg_rating: float | None


class MyListingsOverview(BaseModel):
    total_listings: int
    active_listings: int
    total_saved: int
    review_count: int
    avg_rating: float | None
    listings: list[MyListingSummary]


def my_listing_from_row(row: RowMapping) -> MyListingSummary:
    details = row["posting_details"] or {}
    avg_rating = row["avg_rating"]
    return MyListingSummary(
        id=row["id"],
        title=details.get("title") or row["address"],
        address=row["address"],
        city=row["city"],
        campus=row["campus"],
        type=row["type"],
        status=row["status"],
        monthly_price=row["price_monthly"],
        bedroom=row["bedroom"],
        bathroom=row["bathroom"],
        available_from=row["available_from"],
        available_to=row["available_to"],
        posted_at=row["posted_at"],
        photo_paths=details.get("photoPaths", []),
        saved_count=row["saved_count"],
        review_count=row["review_count"],
        avg_rating=round(avg_rating, 1) if avg_rating is not None else None,
    )


@router.get("/mine", response_model=MyListingsOverview)
def get_my_listings(token: Annotated[TokenData, Depends(get_token_data)]):
    with db.engine.begin() as connection:
        rows = (
            connection.execute(
                sqlalchemy.text("""
                SELECT listing.*, campus.campus,
                       COALESCE(saved.saved_count, 0) AS saved_count,
                       COALESCE(reviews.review_count, 0) AS review_count,
                       reviews.avg_rating
                FROM listing
                JOIN campus ON campus.id = listing.campus
                LEFT JOIN (
                    SELECT listing_id, count(*) AS saved_count
                    FROM saved_listings
                    GROUP BY listing_id
                ) saved ON saved.listing_id = listing.id
                LEFT JOIN (
                    SELECT listing_id, count(*) AS review_count, avg(stars) AS avg_rating
                    FROM listing_reviews
                    GROUP BY listing_id
                ) reviews ON reviews.listing_id = listing.id
                WHERE listing.poster_id = :poster_id
                ORDER BY listing.posted_at DESC
            """),
                {"poster_id": token.sub},
            )
            .mappings()
            .all()
        )

        listings = [my_listing_from_row(row) for row in rows]
        total_reviews = sum(listing.review_count for listing in listings)
        rated_total = sum(
            (listing.avg_rating or 0) * listing.review_count for listing in listings
        )
        return MyListingsOverview(
            total_listings=len(listings),
            active_listings=sum(1 for l in listings if l.status == "SHOWING"),
            total_saved=sum(listing.saved_count for listing in listings),
            review_count=total_reviews,
            avg_rating=round(rated_total / total_reviews, 1) if total_reviews else None,
            listings=listings,
        )


@router.get("/saved", response_model=list[Listing])
def get_saved_listings(token: Annotated[TokenData, Depends(get_token_data)]):
    with db.engine.connect() as connection:
        rows = connection.execute(
            sqlalchemy.text("""
                SELECT listing.*, campus.campus
                FROM saved_listings
                JOIN listing ON listing.id = saved_listings.listing_id
                JOIN campus ON campus.id = listing.campus
                WHERE saved_listings.user_id = :user_id
                ORDER BY saved_listings.saved_at DESC, listing.id DESC
            """),
            {"user_id": token.sub},
        ).mappings()
        return [listing_from_row(row) for row in rows]


@router.put("/saved/{listing_id}", status_code=204)
def save_listing(
    listing_id: Annotated[int, Path(gt=0, le=2147483647)],
    token: Annotated[TokenData, Depends(get_token_data)],
) -> None:
    params = {"user_id": token.sub, "listing_id": listing_id}
    with db.engine.begin() as connection:
        exists = connection.execute(
            sqlalchemy.text("""
                SELECT listing.id FROM listing CROSS JOIN users
                WHERE listing.id = :listing_id AND users.id = :user_id
                FOR KEY SHARE
            """),
            params,
        ).scalar_one_or_none()
        if exists is None:
            raise HTTPException(404, "Listing or account not found.")
        connection.execute(
            sqlalchemy.text("""
                INSERT INTO saved_listings (user_id, listing_id)
                VALUES (:user_id, :listing_id)
                ON CONFLICT (user_id, listing_id) DO NOTHING
            """),
            params,
        )


@router.delete("/saved/{listing_id}", status_code=204)
def remove_saved_listing(
    listing_id: Annotated[int, Path(gt=0, le=2147483647)],
    token: Annotated[TokenData, Depends(get_token_data)],
) -> None:
    with db.engine.begin() as connection:
        connection.execute(
            sqlalchemy.text("""
                DELETE FROM saved_listings
                WHERE user_id = :user_id AND listing_id = :listing_id
            """),
            {"user_id": token.sub, "listing_id": listing_id},
        )


@router.get("/{listing_id}", response_model=ListingDetail)
def get_listing(listing_id: int):
    with db.engine.begin() as connection:
        listing = connection.execute(
            sqlalchemy.text("""
                SELECT listing.*, campus.campus AS campus_name
                FROM listing JOIN campus ON campus.id = listing.campus
                WHERE listing.id = :listing_id
                """),
            [{"listing_id": listing_id}],
        ).one_or_none()

        if listing is None:
            raise HTTPException(
                status_code=404, detail="Listing was not found in the Database"
            )

        return ListingDetail(
            id=listing.id,
            posterId=listing.poster_id,
            campus=listing.campus_name,
            city=listing.city,
            type=listing.type,
            bedroom=listing.bedroom,
            bathroom=listing.bathroom,
            square_ft=listing.square_ft,
            monthly_price=listing.price_monthly,
            available_from=listing.available_from,
            available_to=listing.available_to,
            status=listing.status,
            address=listing.address,
            description=listing.description,
            amenities=listing.amenities or [],
            photo_paths=(listing.posting_details or {}).get("photoPaths", []),
            details=public_posting_details(listing.posting_details),
        )


@router.get("/{listing_id}/edit", response_model=EditableListing)
def get_editable_listing(
    listing_id: Annotated[int, Path(gt=0, le=2147483647)],
    token: Annotated[TokenData, Depends(get_token_data)],
) -> EditableListing:
    with db.engine.begin() as connection:
        listing = (
            connection.execute(
                sqlalchemy.text("""
                SELECT listing.*, campus.campus AS campus_name,
                       sublease_listing_detail.unit_type,
                       sublease_listing_detail.roommates_remaining,
                       sublease_listing_detail.furnished,
                       sublease_listing_detail.security_deposit,
                       sublease_listing_detail.sublet_reason
                FROM listing JOIN campus ON campus.id = listing.campus
                LEFT JOIN sublease_listing_detail
                    ON sublease_listing_detail.listing_id = listing.id
                WHERE listing.id = :listing_id AND listing.poster_id = :poster_id
                """),
                {"listing_id": listing_id, "poster_id": token.sub},
            )
            .mappings()
            .one_or_none()
        )

        if listing is None:
            raise HTTPException(status_code=404, detail="Listing not found.")

        details = listing["posting_details"] or {}
        return EditableListing(
            **listing_from_row(listing, campus=listing["campus_name"]).model_dump(),
            details={
                key: value for key, value in details.items() if key != "photoPaths"
            },
            sublease=SubleaseDetails.model_validate(listing)
            if listing["unit_type"]
            else None,
        )


@router.delete("/{listing_id}")
def delete_listing(
    listing_id: Annotated[int, Path(gt=0, le=2147483647)],
    token: Annotated[TokenData, Depends(get_token_data)],
) -> dict[str, int]:
    with db.engine.begin() as connection:
        deleted = connection.execute(
            sqlalchemy.text("""
                DELETE FROM listing
                WHERE id = :listing_id AND poster_id = :poster_id
                RETURNING id
                """),
            {"listing_id": listing_id, "poster_id": token.sub},
        ).scalar_one_or_none()

        if deleted is None:
            raise HTTPException(
                status_code=404,
                detail="Listing not found.",
            )

        return {"id": deleted}


@router.put("/{listing_id}")
def update_listing(
    listing_id: Annotated[int, Path(gt=0, le=2147483647)],
    listing: UpdateListing,
    token: Annotated[TokenData, Depends(get_token_data)],
) -> dict[str, int]:
    validate_listing_content(listing)

    with db.engine.begin() as connection:
        current = (
            connection.execute(
                sqlalchemy.text("""
                SELECT type, posting_details
                FROM listing
                WHERE id = :listing_id AND poster_id = :poster_id
                FOR UPDATE
                """),
                {"listing_id": listing_id, "poster_id": token.sub},
            )
            .mappings()
            .one_or_none()
        )
        if current is None:
            raise HTTPException(status_code=404, detail="Listing not found.")
        if current["type"] != listing.type:
            raise HTTPException(
                status_code=422, detail="Listing type cannot be changed."
            )

        details = current["posting_details"] or {}
        existing_photos = set(details.get("photoPaths", []))
        photo_paths = []
        for photo in listing.photos:
            if photo in existing_photos:
                photo_paths.append(photo)
            elif PHOTO_KEY_PATTERN.fullmatch(photo):
                photo_paths.append(f"listings/{token.sub}/{listing.upload_key}/{photo}")
            else:
                raise HTTPException(
                    status_code=409, detail="A photo is no longer on this listing."
                )
        if len(set(photo_paths)) != len(photo_paths):
            raise HTTPException(
                status_code=422, detail="Listing photos must be unique."
            )

        connection.execute(
            sqlalchemy.text("""
                UPDATE listing
                SET city = :city, bedroom = :bedroom, bathroom = :bathroom,
                    square_ft = :square_ft, price_monthly = :monthly_price,
                    available_from = :available_from, available_to = :available_to,
                    status = :status, address = :address, description = :description,
                    amenities = :amenities, posting_details = :posting_details
                WHERE id = :listing_id AND poster_id = :poster_id
                """).bindparams(
                sqlalchemy.bindparam("amenities", type_=JSON),
                sqlalchemy.bindparam("posting_details", type_=JSON),
            ),
            {
                **listing.model_dump(),
                "listing_id": listing_id,
                "poster_id": token.sub,
                "posting_details": {
                    **details,
                    **listing.posting_details,
                    "photoPaths": photo_paths,
                },
            },
        )
        if listing.sublease is not None:
            upsert_sublease_detail(connection, listing_id, listing.sublease)
        return {"id": listing_id}
