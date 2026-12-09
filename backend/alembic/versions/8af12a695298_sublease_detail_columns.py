"""Add furnished, security deposit and sublet reason to sublease detail."""

from alembic import op
import sqlalchemy as sa

revision = "8af12a695298"
down_revision = "b0318f7b2c06"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.add_column(
        "sublease_listing_detail",
        sa.Column("furnished", sa.Boolean(), nullable=False, server_default="false"),
    )
    op.add_column(
        "sublease_listing_detail",
        sa.Column("security_deposit", sa.Numeric(10, 2), nullable=True),
    )
    op.add_column(
        "sublease_listing_detail",
        sa.Column("sublet_reason", sa.Text(), nullable=True),
    )


def downgrade() -> None:
    op.drop_column("sublease_listing_detail", "sublet_reason")
    op.drop_column("sublease_listing_detail", "security_deposit")
    op.drop_column("sublease_listing_detail", "furnished")
