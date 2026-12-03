"""Add paid listing plans and Razorpay purchase credits."""

from alembic import op
import sqlalchemy as sa


revision = '20261127_0007'
down_revision = '20261117_0006'
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        'listing_plans',
        sa.Column('id', sa.Integer(), primary_key=True),
        sa.Column('code', sa.String(length=30), nullable=False, unique=True),
        sa.Column('name', sa.String(length=100), nullable=False),
        sa.Column('property_limit', sa.Integer(), nullable=False),
        sa.Column('amount_paise', sa.Integer(), nullable=False),
        sa.Column('is_active', sa.Boolean(), nullable=False, server_default=sa.true()),
        sa.Column('created_at', sa.DateTime(), nullable=False, server_default=sa.func.current_timestamp()),
    )
    op.create_table(
        'listing_purchases',
        sa.Column('id', sa.Integer(), primary_key=True),
        sa.Column('user_id', sa.BigInteger(), nullable=False),
        sa.Column('plan_id', sa.Integer(), sa.ForeignKey('listing_plans.id'), nullable=False),
        sa.Column('razorpay_order_id', sa.String(length=100), nullable=False, unique=True),
        sa.Column('razorpay_payment_id', sa.String(length=100), nullable=True, unique=True),
        sa.Column('amount_paise', sa.Integer(), nullable=False),
        sa.Column('total_slots', sa.Integer(), nullable=False),
        sa.Column('remaining_slots', sa.Integer(), nullable=False),
        sa.Column('status', sa.String(length=20), nullable=False, server_default='created'),
        sa.Column('created_at', sa.DateTime(), nullable=False, server_default=sa.func.current_timestamp()),
        sa.Column('paid_at', sa.DateTime(), nullable=True),
    )
    op.create_index('ix_listing_purchases_user_id', 'listing_purchases', ['user_id'])
    op.bulk_insert(sa.table('listing_plans',
        sa.column('code', sa.String), sa.column('name', sa.String),
        sa.column('property_limit', sa.Integer), sa.column('amount_paise', sa.Integer)), [
        {'code': 'single', 'name': 'Single Property', 'property_limit': 1, 'amount_paise': 29900},
        {'code': 'five', 'name': '5 Properties', 'property_limit': 5, 'amount_paise': 59900},
        {'code': 'ten', 'name': '10 Properties', 'property_limit': 10, 'amount_paise': 99900},
    ])


def downgrade() -> None:
    op.drop_index('ix_listing_purchases_user_id', table_name='listing_purchases')
    op.drop_table('listing_purchases')
    op.drop_table('listing_plans')
