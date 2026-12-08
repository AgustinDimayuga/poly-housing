"""Store listing bookmarks by account."""

from alembic import op
import sqlalchemy as sa

revision = "b0318f7b2c06"
down_revision = "7a37e62f4e92"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "saved_listings",
        sa.Column(
            "user_id",
            sa.Integer(),
            sa.ForeignKey("users.id", ondelete="CASCADE"),
            primary_key=True,
        ),
        sa.Column(
            "listing_id",
            sa.Integer(),
            sa.ForeignKey("listing.id", ondelete="CASCADE"),
            primary_key=True,
        ),
        sa.Column(
            "saved_at",
            sa.DateTime(timezone=True),
            nullable=False,
            server_default=sa.func.now(),
        ),
    )
    op.create_index("ix_saved_listings_listing_id", "saved_listings", ["listing_id"])


def downgrade() -> None:
    op.drop_table("saved_listings")
