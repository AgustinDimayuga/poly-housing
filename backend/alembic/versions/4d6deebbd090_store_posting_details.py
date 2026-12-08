"""Store posting details and prevent duplicate publish requests."""

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects.postgresql import JSONB

revision = "4d6deebbd090"
down_revision = "1f249085fc44"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.add_column("listing", sa.Column("posting_details", JSONB()))
    op.add_column("listing", sa.Column("publish_key", sa.Uuid()))
    op.create_unique_constraint(
        "uq_listing_poster_publish_key", "listing", ["poster_id", "publish_key"]
    )


def downgrade() -> None:
    op.drop_constraint("uq_listing_poster_publish_key", "listing", type_="unique")
    op.drop_column("listing", "publish_key")
    op.drop_column("listing", "posting_details")
