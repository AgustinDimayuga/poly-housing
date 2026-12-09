from datetime import date
from typing import Annotated, Literal

import sqlalchemy as sa
from fastapi import APIRouter, Depends, HTTPException, Path, status
from pydantic import BaseModel, ConfigDict, Field
from sqlalchemy.dialects.postgresql import JSONB

from app import db
from app.model import TokenData
from app.user_helper import get_token_data

router = APIRouter(prefix="/reviews", tags=["reviews"])
Rating = Annotated[int, Field(ge=1, le=5)]


class ReviewInput(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    listingId: int = Field(gt=0, le=2147483647)
    moveIn: date
    moveOut: date | None
    arrangement: Literal["shared", "alone", "family"]
    rent: str = Field(default="", max_length=100)
    overallRating: Rating
    condRating: Rating | None = None
    landlordRating: Rating | None = None
    maintRating: Rating | None = None
    title: str = Field(min_length=1, max_length=150)
    review: str = Field(min_length=1, max_length=2000)
    budget: str = Field(default="", max_length=2000)
    advice: str = Field(default="", max_length=500)
    displayName: str = Field(default="", max_length=80)
    anonymous: bool = False
    livedHere: Literal[True]
    guidelinesAccepted: Literal[True]


class PublicReview(BaseModel):
    id: int
    name: str
    moveInYear: int
    moveOutYear: int | None
    rating: int
    title: str
    comment: str
    budget: str
    advice: str


class OwnReview(ReviewInput):
    id: int


def review_values(review: ReviewInput, user_id: int) -> dict:
    if review.moveOut is not None and review.moveOut < review.moveIn:
        raise HTTPException(422, "Move-out cannot be before move-in.")
    return {
        "listing_id": review.listingId,
        "user_id": user_id,
        "stars": review.overallRating,
        "title": review.title,
        "review": review.review,
        "display_name": "Anonymous" if review.anonymous else (review.displayName or "Resident"),
        "move_in": review.moveIn,
        "move_out": review.moveOut,
        "details": review.model_dump(
            include={
                "arrangement",
                "rent",
                "condRating",
                "landlordRating",
                "maintRating",
                "budget",
                "advice",
                "anonymous",
                "displayName",
            }
        ),
    }


@router.post("/", status_code=status.HTTP_201_CREATED)
def create_review(review: ReviewInput, token: Annotated[TokenData, Depends(get_token_data)]) -> dict[str, int]:
    values = review_values(review, token.sub)

    with db.engine.begin() as connection:
        if not connection.execute(
            sa.text("SELECT 1 FROM listing WHERE id = :id FOR KEY SHARE"),
            {"id": review.listingId},
        ).scalar_one_or_none():
            raise HTTPException(404, "Listing not found.")
        if not connection.execute(
            sa.text("SELECT 1 FROM users WHERE id = :id FOR KEY SHARE"),
            {"id": token.sub},
        ).scalar_one_or_none():
            raise HTTPException(401, "Sign in to submit a review.")

        user_role = connection.execute(sa.text("SELECT role FROM users WHERE id = :id"), {"id": token.sub}).scalar_one()

        if user_role != "STUDENT":
            raise HTTPException(401, "You must be a student to write a review.")

        review_id = connection.execute(
            sa.text("""
                INSERT INTO listing_reviews
                    (listing_id, user_id, stars, title, review, display_name, move_in, move_out, details)
                VALUES
                    (:listing_id, :user_id, :stars, :title, :review, :display_name, :move_in, :move_out, :details)
                ON CONFLICT ON CONSTRAINT uq_listing_review_author DO NOTHING
                RETURNING id
            """).bindparams(sa.bindparam("details", type_=JSONB)),
            values,
        ).scalar_one_or_none()
        if review_id is None:
            raise HTTPException(409, "You already reviewed this listing.")
        return {"id": review_id}


@router.get("/{listing_id}/mine", response_model=OwnReview | None)
def get_own_review(
    listing_id: Annotated[int, Path(gt=0, le=2147483647)],
    token: Annotated[TokenData, Depends(get_token_data)],
):
    with db.engine.connect() as connection:
        row = connection.execute(
            sa.text("""
                SELECT id, move_in, move_out, stars, title, review, display_name, details
                FROM listing_reviews
                WHERE listing_id = :listing_id AND user_id = :user_id
            """),
            {"listing_id": listing_id, "user_id": token.sub},
        ).one_or_none()
        if row is None:
            return None
        details = row.details
        return OwnReview(
            id=row.id,
            listingId=listing_id,
            moveIn=row.move_in,
            moveOut=row.move_out,
            overallRating=row.stars,
            title=row.title,
            review=row.review,
            displayName=details.get("displayName", row.display_name),
            anonymous=details.get("anonymous", False),
            livedHere=True,
            guidelinesAccepted=True,
            arrangement=details.get("arrangement", "shared"),
            rent=details.get("rent", ""),
            condRating=details.get("condRating"),
            landlordRating=details.get("landlordRating"),
            maintRating=details.get("maintRating"),
            budget=details.get("budget", ""),
            advice=details.get("advice", ""),
        )


@router.put("/{listing_id}/mine")
def update_review(
    listing_id: Annotated[int, Path(gt=0, le=2147483647)],
    review: ReviewInput,
    token: Annotated[TokenData, Depends(get_token_data)],
) -> dict[str, int]:
    if review.listingId != listing_id:
        raise HTTPException(422, "Review must stay on the same listing.")
    values = review_values(review, token.sub)
    with db.engine.begin() as connection:
        review_id = connection.execute(
            sa.text("""
                UPDATE listing_reviews
                SET stars = :stars, title = :title, review = :review,
                    display_name = :display_name, move_in = :move_in,
                    move_out = :move_out, details = :details
                WHERE listing_id = :listing_id AND user_id = :user_id
                RETURNING id
            """).bindparams(sa.bindparam("details", type_=JSONB)),
            values,
        ).scalar_one_or_none()
        if review_id is None:
            raise HTTPException(404, "Your review was not found.")
        return {"id": review_id}


@router.get("/{listing_id}", response_model=list[PublicReview])
def get_reviews(listing_id: Annotated[int, Path(gt=0, le=2147483647)]):
    with db.engine.connect() as connection:
        rows = connection.execute(
            sa.text("""
                SELECT id, display_name, move_in, move_out, stars, title, review,
                       details->>'budget' AS budget, details->>'advice' AS advice
                FROM listing_reviews
                WHERE listing_id = :listing_id
                ORDER BY id DESC
            """),
            {"listing_id": listing_id},
        )
        return [
            PublicReview(
                id=row.id,
                name=row.display_name,
                moveInYear=row.move_in.year,
                moveOutYear=row.move_out.year if row.move_out else None,
                rating=row.stars,
                title=row.title,
                comment=row.review,
                budget=row.budget or "",
                advice=row.advice or "",
            )
            for row in rows
        ]
