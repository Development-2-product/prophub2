"""Store owner contact details for employee-managed listings."""

from alembic import op
import sqlalchemy as sa


revision = '20261203_0011'
down_revision = '20261128_0010'
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        'employee_property_owners',
        sa.Column('property_id', sa.BigInteger(), sa.ForeignKey('properties.id', ondelete='CASCADE'), primary_key=True),
        sa.Column('owner_name', sa.String(length=150), nullable=False),
        sa.Column('occupation', sa.String(length=120), nullable=False),
        sa.Column('email', sa.String(length=255), nullable=False),
        sa.Column('phone', sa.String(length=30), nullable=False),
        sa.Column('alternate_phone', sa.String(length=30), nullable=True),
        sa.Column('address', sa.Text(), nullable=True),
        sa.Column('updated_at', sa.DateTime(), nullable=False, server_default=sa.text('CURRENT_TIMESTAMP')),
    )


def downgrade() -> None:
    op.drop_table('employee_property_owners')
