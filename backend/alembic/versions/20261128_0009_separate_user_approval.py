"""Add independent user-account approval status."""

from alembic import op
import sqlalchemy as sa


revision = '20261128_0009'
down_revision = '20261128_0008'
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.add_column('users', sa.Column('account_status', sa.String(length=20), nullable=False, server_default='approved'))
    op.execute(sa.text("UPDATE users SET account_status = 'approved' WHERE role IN ('admin', 'employee', 'owner') OR account_status IS NULL"))
    op.alter_column('users', 'account_status', server_default=None)


def downgrade() -> None:
    op.drop_column('users', 'account_status')
