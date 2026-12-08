"""Add resident reviews for individual listings."""

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects.postgresql import JSONB

revision = "7a37e62f4e92"
down_revision = "4d6deebbd090"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "listing_reviews",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column(
            "listing_id",
            sa.Integer(),
            sa.ForeignKey("listing.id", ondelete="CASCADE"),
            nullable=False,
        ),
        sa.Column(
            "user_id",
            sa.Integer(),
            sa.ForeignKey("users.id", ondelete="CASCADE"),
            nullable=False,
        ),
        sa.Column("stars", sa.SmallInteger(), nullable=False),
        sa.Column("title", sa.String(150), nullable=False),
        sa.Column("review", sa.Text(), nullable=False),
        sa.Column("display_name", sa.String(80), nullable=False),
        sa.Column("move_in", sa.Date(), nullable=False),
        sa.Column("move_out", sa.Date()),
        sa.Column("details", JSONB(), nullable=False),
        sa.UniqueConstraint("listing_id", "user_id", name="uq_listing_review_author"),
        sa.CheckConstraint("stars BETWEEN 1 AND 5", name="ck_listing_review_stars"),
        sa.CheckConstraint(
            "move_out IS NULL OR move_out >= move_in",
            name="ck_listing_review_residency",
        ),
    )


def downgrade() -> None:
    op.drop_table("listing_reviews")
