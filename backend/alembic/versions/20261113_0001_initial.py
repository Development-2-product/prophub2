"""Create the PostgreSQL schema and seed reference data."""

import json
import re
from pathlib import Path

from alembic import op
import sqlalchemy as sa

revision = '20261113_0001'
down_revision = None
branch_labels = None
depends_on = None


def _slug(value: str) -> str:
    return re.sub(r'[^a-z0-9]+', '-', value.lower()).strip('-')


def upgrade() -> None:
    op.create_table(
        'property_categories',
        sa.Column('id', sa.Integer(), sa.Identity(), primary_key=True),
        sa.Column('name', sa.String(100), nullable=False),
        sa.Column('slug', sa.String(120), nullable=False),
        sa.Column('is_active', sa.Boolean(), nullable=False, server_default=sa.true()),
        sa.Column('created_at', sa.DateTime(), nullable=False, server_default=sa.text('CURRENT_TIMESTAMP')),
        sa.UniqueConstraint('name', name='uq_property_categories_name'),
        sa.UniqueConstraint('slug', name='uq_property_categories_slug'),
    )
    op.create_table(
        'amenities',
        sa.Column('id', sa.Integer(), sa.Identity(), primary_key=True),
        sa.Column('name', sa.String(100), nullable=False),
        sa.Column('slug', sa.String(120), nullable=False),
        sa.Column('is_active', sa.Boolean(), nullable=False, server_default=sa.true()),
        sa.Column('created_at', sa.DateTime(), nullable=False, server_default=sa.text('CURRENT_TIMESTAMP')),
        sa.UniqueConstraint('name', name='uq_amenities_name'),
        sa.UniqueConstraint('slug', name='uq_amenities_slug'),
    )
    op.create_table(
        'states',
        sa.Column('id', sa.Integer(), sa.Identity(), primary_key=True),
        sa.Column('name', sa.String(100), nullable=False),
        sa.Column('code', sa.String(10), nullable=True),
        sa.Column('is_active', sa.Boolean(), nullable=False, server_default=sa.true()),
        sa.Column('created_at', sa.DateTime(), nullable=False, server_default=sa.text('CURRENT_TIMESTAMP')),
        sa.UniqueConstraint('name', name='uq_states_name'),
        sa.UniqueConstraint('code', name='uq_states_code'),
    )
    op.create_table(
        'users',
        sa.Column('id', sa.BigInteger(), sa.Identity(), primary_key=True),
        sa.Column('email', sa.String(255), nullable=False),
        sa.Column('password_hash', sa.String(255), nullable=False),
        sa.Column('role', sa.String(20), nullable=False, server_default='user'),
        sa.Column('is_active', sa.Boolean(), nullable=False, server_default=sa.true()),
        sa.Column('created_at', sa.DateTime(), nullable=False, server_default=sa.text('CURRENT_TIMESTAMP')),
        sa.Column('updated_at', sa.DateTime(), nullable=False, server_default=sa.text('CURRENT_TIMESTAMP')),
        sa.UniqueConstraint('email', name='uq_users_email'),
        sa.CheckConstraint("role IN ('admin', 'employee', 'owner', 'user')", name='users_role_check'),
    )
    op.create_index('ix_users_email', 'users', ['email'], unique=False)
    op.create_table(
        'properties',
        sa.Column('id', sa.BigInteger(), sa.Identity(), primary_key=True),
        sa.Column('owner_id', sa.BigInteger(), sa.ForeignKey('users.id'), nullable=False),
        sa.Column('title', sa.String(255), nullable=False),
        sa.Column('description', sa.Text(), nullable=False),
        sa.Column('listing_type', sa.String(20), nullable=False),
        sa.Column('property_type', sa.String(30), nullable=False),
        sa.Column('price', sa.Numeric(18, 2), nullable=False),
        sa.Column('is_negotiable', sa.Boolean(), nullable=False, server_default=sa.false()),
        sa.Column('negotiable_price', sa.Numeric(18, 2), nullable=True),
        sa.Column('rent_advance_months', sa.Integer(), nullable=True),
        sa.Column('currency', sa.String(3), nullable=False, server_default='INR'),
        sa.Column('location', sa.String(255), nullable=False),
        sa.Column('city', sa.String(100), nullable=False),
        sa.Column('state', sa.String(100), nullable=True),
        sa.Column('country', sa.String(100), nullable=False),
        sa.Column('bedrooms', sa.Integer(), nullable=False, server_default='0'),
        sa.Column('bathrooms', sa.Integer(), nullable=False, server_default='0'),
        sa.Column('area', sa.Numeric(14, 2), nullable=False),
        sa.Column('area_unit', sa.String(20), nullable=False, server_default='sqft'),
        sa.Column('furnished', sa.String(30), nullable=True),
        sa.Column('parking', sa.Integer(), nullable=False, server_default='0'),
        sa.Column('year_built', sa.Integer(), nullable=True),
        sa.Column('amenities', sa.JSON(), nullable=False),
        sa.Column('images', sa.JSON(), nullable=False),
        sa.Column('video_path', sa.String(500), nullable=True),
        sa.Column('map_location', sa.String(500), nullable=True),
        sa.Column('status', sa.String(20), nullable=False, server_default='verified'),
        sa.Column('created_at', sa.DateTime(), nullable=False, server_default=sa.text('CURRENT_TIMESTAMP')),
        sa.Column('updated_at', sa.DateTime(), nullable=False, server_default=sa.text('CURRENT_TIMESTAMP')),
        sa.CheckConstraint("listing_type IN ('sale', 'rent', 'lease')", name='properties_listing_type_check'),
        sa.CheckConstraint("status IN ('pending', 'verified', 'rejected')", name='properties_status_check'),
    )
    op.create_index('ix_properties_owner_id', 'properties', ['owner_id'])
    op.create_table(
        'cities',
        sa.Column('id', sa.Integer(), sa.Identity(), primary_key=True),
        sa.Column('state_id', sa.Integer(), sa.ForeignKey('states.id', ondelete='CASCADE'), nullable=False),
        sa.Column('name', sa.String(150), nullable=False),
        sa.Column('slug', sa.String(180), nullable=False),
        sa.Column('is_active', sa.Boolean(), nullable=False, server_default=sa.true()),
        sa.Column('created_at', sa.DateTime(), nullable=False, server_default=sa.text('CURRENT_TIMESTAMP')),
        sa.UniqueConstraint('slug', name='uq_cities_slug'),
    )
    op.create_index('ix_cities_state_id', 'cities', ['state_id'])
    op.create_table(
        'oauth_accounts',
        sa.Column('id', sa.Integer(), sa.Identity(), primary_key=True),
        sa.Column('user_id', sa.BigInteger(), sa.ForeignKey('users.id'), nullable=False),
        sa.Column('provider', sa.String(30), nullable=False),
        sa.Column('provider_user_id', sa.String(255), nullable=False),
        sa.Column('provider_email', sa.String(255), nullable=False),
        sa.Column('created_at', sa.DateTime(), nullable=False, server_default=sa.text('CURRENT_TIMESTAMP')),
        sa.UniqueConstraint('provider', 'provider_user_id', name='uq_oauth_provider_user'),
    )
    op.create_index('ix_oauth_accounts_user_id', 'oauth_accounts', ['user_id'])
    op.create_table(
        'employee_profiles',
        sa.Column('id', sa.Integer(), sa.Identity(), primary_key=True),
        sa.Column('user_id', sa.BigInteger(), sa.ForeignKey('users.id'), nullable=False),
        sa.Column('created_by_admin_id', sa.BigInteger(), sa.ForeignKey('users.id'), nullable=False),
        sa.Column('full_name', sa.String(150), nullable=False, server_default=''),
        sa.Column('employee_id', sa.String(50), nullable=False, server_default=''),
        sa.Column('phone', sa.String(30), nullable=True),
        sa.Column('department', sa.String(100), nullable=True),
        sa.Column('designation', sa.String(100), nullable=True),
        sa.Column('state', sa.String(100), nullable=True),
        sa.Column('city', sa.String(100), nullable=True),
        sa.Column('work_location', sa.String(255), nullable=True),
        sa.Column('created_at', sa.DateTime(), nullable=False, server_default=sa.text('CURRENT_TIMESTAMP')),
        sa.UniqueConstraint('user_id', name='uq_employee_user'),
        sa.UniqueConstraint('employee_id', name='uq_employee_profiles_employee_id'),
    )
    op.create_table(
        'property_reviews',
        sa.Column('id', sa.Integer(), sa.Identity(), primary_key=True),
        sa.Column('property_id', sa.BigInteger(), sa.ForeignKey('properties.id'), nullable=False),
        sa.Column('reviewer_id', sa.BigInteger(), sa.ForeignKey('users.id'), nullable=False),
        sa.Column('decision', sa.String(20), nullable=False),
        sa.Column('notes', sa.Text(), nullable=True),
        sa.Column('created_at', sa.DateTime(), nullable=False, server_default=sa.text('CURRENT_TIMESTAMP')),
    )
    op.create_index('ix_property_reviews_property_id', 'property_reviews', ['property_id'])
    op.create_table(
        'wishlist_items',
        sa.Column('id', sa.Integer(), sa.Identity(), primary_key=True),
        sa.Column('user_id', sa.BigInteger(), sa.ForeignKey('users.id'), nullable=False),
        sa.Column('property_id', sa.BigInteger(), sa.ForeignKey('properties.id'), nullable=False),
        sa.Column('created_at', sa.DateTime(), nullable=False, server_default=sa.text('CURRENT_TIMESTAMP')),
        sa.UniqueConstraint('user_id', 'property_id', name='uq_wishlist_user_property'),
    )
    op.create_index('ix_wishlist_items_user_id', 'wishlist_items', ['user_id'])
    op.create_index('ix_wishlist_items_property_id', 'wishlist_items', ['property_id'])

    connection = op.get_bind()
    connection.execute(sa.text(
        "INSERT INTO users (email, password_hash, role) VALUES "
        "('admin@gmail.com', :password_hash, 'admin') ON CONFLICT (email) DO NOTHING"
    ), {'password_hash': 'pbkdf2_sha256$600000$cHJvcGh1Yi1hZG1pbi1zYWx0$yxd16C6AspceAC8-SpFwrrqq7Usf9GzXcuhAcxFEHYs'})
    categories = ['Apartment', 'Villa', 'Commercial', 'Penthouse', 'Townhouse', 'Land', 'Office', 'Plot', 'Farmhouse', 'Warehouse', 'Retail', 'Industrial', 'Co-working', 'Hotel', 'Other']
    connection.execute(sa.text(
        "INSERT INTO property_categories (name, slug) VALUES (:name, :slug) ON CONFLICT (name) DO NOTHING"
    ), [{'name': name, 'slug': _slug(name)} for name in categories])
    amenities = ['Swimming Pool', 'Gymnasium', 'Covered Parking', '24/7 Security']
    connection.execute(sa.text(
        "INSERT INTO amenities (name, slug) VALUES (:name, :slug) ON CONFLICT (name) DO NOTHING"
    ), [{'name': name, 'slug': _slug(name)} for name in amenities])

    source = Path(__file__).resolve().parents[2] / 'sql' / 'india_states_districts.json'
    districts = json.loads(source.read_text(encoding='utf-8'))['districts']
    state_aliases = {'Andaman and Nicobar': 'Andaman and Nicobar Islands', 'National Capital Territory of Delhi': 'Delhi'}
    states = {}
    cities = []
    for item in districts:
        state = state_aliases.get(item['state'], item['state'])
        states.setdefault(state, item['stateCode'])
        cities.append((state, item['district']))
    connection.execute(sa.text(
        "INSERT INTO states (name, code) VALUES (:name, :code) ON CONFLICT (name) DO NOTHING"
    ), [{'name': name, 'code': code} for name, code in states.items()])
    state_ids = dict(connection.execute(sa.text('SELECT name, id FROM states')).all())
    connection.execute(sa.text(
        "INSERT INTO cities (state_id, name, slug) VALUES (:state_id, :name, :slug) ON CONFLICT (slug) DO NOTHING"
    ), [{'state_id': state_ids[state], 'name': city, 'slug': _slug(f'{state}-{city}')} for state, city in cities])


def downgrade() -> None:
    op.drop_table('wishlist_items')
    op.drop_index('ix_property_reviews_property_id', table_name='property_reviews')
    op.drop_table('property_reviews')
    op.drop_table('employee_profiles')
    op.drop_index('ix_oauth_accounts_user_id', table_name='oauth_accounts')
    op.drop_table('oauth_accounts')
    op.drop_index('ix_cities_state_id', table_name='cities')
    op.drop_table('cities')
    op.drop_index('ix_properties_owner_id', table_name='properties')
    op.drop_table('properties')
    op.drop_index('ix_users_email', table_name='users')
    op.drop_table('users')
    op.drop_table('states')
    op.drop_table('amenities')
    op.drop_table('property_categories')
