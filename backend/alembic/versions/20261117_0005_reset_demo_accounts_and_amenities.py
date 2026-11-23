"""Reset demo business data and seed one account for every supported role.

This is intentionally destructive for existing properties. It preserves
existing accounts and audit history, and creates or refreshes four local demo
accounts.
"""

import re

from alembic import op
import sqlalchemy as sa


revision = '20261117_0005'
down_revision = '20261114_0004'
branch_labels = None
depends_on = None


AMENITIES = [
    'Swimming Pool', 'Gymnasium', 'Covered Parking', '24/7 Security',
    'Power Backup', 'Lift/Elevator', 'Clubhouse', 'Children\'s Play Area',
    'Garden', 'Jogging Track', 'Tennis Court', 'Badminton Court',
    'Basketball Court', 'Sauna', 'Steam Room', 'Jacuzzi', 'Home Theatre',
    'Study Room', 'Servant Room', 'Guest Room', 'Pooja Room', 'Store Room',
    'Modular Kitchen', 'Fully Furnished', 'Semi-Furnished', 'Air Conditioning',
    'Central Heating', 'Fire Safety', 'CCTV', 'Security Guard',
    'Intercom', 'Gated Community', 'Visitor Parking', 'EV Charging',
    'Internet/Wi-Fi', 'Solar Panels', 'Rainwater Harvesting', 'Water Purifier',
    'Waste Disposal', 'Pet Friendly', 'Wheelchair Accessible', 'Balcony',
    'Terrace', 'Lake View', 'Sea View', 'Mountain View', 'Smart Home',
]


ACCOUNTS = [
    {
        'email': 'admin@gmail.com',
        'password_hash': 'pbkdf2_sha256$600000$1QoDfLqOy2raZy2WTq8jdQ$zht5BNv_RWpwGxN5g3KFn1R4HETFsUR1_xbIAfhzse0',
        'role': 'admin',
    },
    {
        'email': 'customer@gmail.com',
        'password_hash': 'pbkdf2_sha256$600000$MMS5ALp1Q2vZB-Xo3-4vpw$-I4xpUmcX9sFqO96WlipR33lE0Ivc3xcb_IIdBIuZZM',
        'role': 'user',
    },
    {
        'email': 'owner@gmail.com',
        'password_hash': 'pbkdf2_sha256$600000$lM8E3J2vStVFw_LUnef4LQ$SAkmCjQaaCZn1D3mFqS6AJQh3t1gSkyazpowzvHWYmA',
        'role': 'owner',
    },
    {
        'email': 'employee@gmail.com',
        'password_hash': 'pbkdf2_sha256$600000$4dZYHZhjQ9832-ZDU5-gCA$Gxc-dsw2Zp5a6oe7wbnW_D8_fLfmo4I1APPCqbCRB38',
        'role': 'employee',
    },
]


def _slug(value: str) -> str:
    return re.sub(r'[^a-z0-9]+', '-', value.lower()).strip('-')


def upgrade() -> None:
    connection = op.get_bind()

    # Remove dependent business records before properties and accounts.
    connection.execute(sa.text('DELETE FROM wishlist_items'))
    connection.execute(sa.text('DELETE FROM property_reviews'))
    connection.execute(sa.text('DELETE FROM properties'))
    connection.execute(
        sa.text(
            "INSERT INTO users (email, password_hash, role, is_active) "
            "VALUES (:email, :password_hash, :role, TRUE) "
            "ON CONFLICT (email) DO UPDATE SET "
            "password_hash = EXCLUDED.password_hash, role = EXCLUDED.role, is_active = TRUE"
        ),
        ACCOUNTS,
    )

    connection.execute(
        sa.text(
            "INSERT INTO amenities (name, slug, is_active) "
            "VALUES (:name, :slug, TRUE) "
            "ON CONFLICT (name) DO UPDATE SET is_active = TRUE"
        ),
        [{'name': name, 'slug': _slug(name)} for name in AMENITIES],
    )

    admin_id = connection.execute(
        sa.text("SELECT id FROM users WHERE email = 'admin@gmail.com'")
    ).scalar_one()
    employee_id = connection.execute(
        sa.text("SELECT id FROM users WHERE email = 'employee@gmail.com'")
    ).scalar_one()
    connection.execute(sa.text(
        "INSERT INTO employee_profiles "
        "(user_id, created_by_admin_id, full_name, employee_id, department, designation, work_location) "
        "SELECT :user_id, :admin_id, 'Demo Employee', 'EMP-0001', "
        "'Operations', 'Property Executive', 'Hyderabad' "
        "WHERE NOT EXISTS (SELECT 1 FROM employee_profiles WHERE user_id = :user_id) "
        "AND NOT EXISTS (SELECT 1 FROM employee_profiles WHERE employee_id = 'EMP-0001')"
    ), {'user_id': employee_id, 'admin_id': admin_id})


def downgrade() -> None:
    connection = op.get_bind()
    connection.execute(sa.text("DELETE FROM employee_profiles WHERE employee_id = 'EMP-0001'"))
