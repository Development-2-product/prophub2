"""Normalize legacy furnished values to the Yes/No contract."""

from alembic import op
import sqlalchemy as sa


revision = '20261117_0006'
down_revision = '20261117_0005'
branch_labels = None
depends_on = None


def upgrade() -> None:
    connection = op.get_bind()
    connection.execute(sa.text(
        "UPDATE properties SET furnished = CASE "
        "WHEN furnished IS NULL OR lower(trim(furnished)) IN ('no', 'false', 'unfurnished', 'none', '') THEN 'No' "
        "ELSE 'Yes' END"
    ))


def downgrade() -> None:
    # The previous free-form values cannot be reconstructed reliably.
    pass
