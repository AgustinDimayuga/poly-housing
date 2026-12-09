"""Drop the landlord role; only students and realtors can sign up."""

from alembic import op
import sqlalchemy as sa

revision = "a239ef8475b1"
down_revision = "981f60cc4afe"
branch_labels = None
depends_on = None


def upgrade() -> None:
    conn = op.get_bind()
    landlord_count = conn.execute(
        sa.text("SELECT count(*) FROM users WHERE role = 'LANDLORD'")
    ).scalar_one()
    if landlord_count:
        raise RuntimeError(
            f"Cannot drop the LANDLORD role: {landlord_count} user(s) still have it."
        )

    op.execute("ALTER TYPE user_role RENAME TO user_role_old")
    op.execute("CREATE TYPE user_role AS ENUM ('STUDENT', 'REALTOR')")
    op.execute(
        "ALTER TABLE users ALTER COLUMN role TYPE user_role USING role::text::user_role"
    )
    op.execute("DROP TYPE user_role_old")


def downgrade() -> None:
    op.execute("ALTER TYPE user_role RENAME TO user_role_new")
    op.execute("CREATE TYPE user_role AS ENUM ('STUDENT', 'LANDLORD', 'REALTOR')")
    op.execute(
        "ALTER TABLE users ALTER COLUMN role TYPE user_role USING role::text::user_role"
    )
    op.execute("DROP TYPE user_role_new")
