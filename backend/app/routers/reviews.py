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


@router.post("/", status_code=status.HTTP_201_CREATED)
def create_review(
    review: ReviewInput, token: Annotated[TokenData, Depends(get_token_data)]
) -> dict[str, int]:
    if review.moveOut is not None and review.moveOut < review.moveIn:
        raise HTTPException(422, "Move-out cannot be before move-in.")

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

        review_id = connection.execute(
            sa.text("""
                INSERT INTO listing_reviews
                    (listing_id, user_id, stars, title, review, display_name, move_in, move_out, details)
                VALUES
                    (:listing_id, :user_id, :stars, :title, :review, :display_name, :move_in, :move_out, :details)
                ON CONFLICT ON CONSTRAINT uq_listing_review_author DO NOTHING
                RETURNING id
            """).bindparams(sa.bindparam("details", type_=JSONB)),
            {
                "listing_id": review.listingId,
                "user_id": token.sub,
                "stars": review.overallRating,
                "title": review.title,
                "review": review.review,
                "display_name": review.displayName or "Resident",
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
                    }
                ),
            },
        ).scalar_one_or_none()
        if review_id is None:
            raise HTTPException(409, "You already reviewed this listing.")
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
