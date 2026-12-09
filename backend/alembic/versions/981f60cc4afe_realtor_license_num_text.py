"""Store realtor license numbers as text, not integer."""

from alembic import op
import sqlalchemy as sa

revision = "981f60cc4afe"
down_revision = "99ee5896d663"
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.alter_column(
        "realtors",
        "license_num",
        type_=sa.String(),
        postgresql_using="license_num::text",
    )


def downgrade() -> None:
    op.alter_column(
        "realtors",
        "license_num",
        type_=sa.Integer(),
        postgresql_using="license_num::integer",
    )
