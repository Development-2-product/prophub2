"""Seed verified demo properties for the admin and employee accounts."""

import json

from alembic import op
import sqlalchemy as sa


revision = '20261128_0008'
down_revision = '20261127_0007'
branch_labels = None
depends_on = None

IMAGE_ONE = '/uploads/properties/4/5ca0663eb778427f8123752bc1fc37af.jpg'
IMAGE_TWO = '/uploads/properties/4/e376436e539849d3bf45877d0888400f.jpg'
VIDEO = '/uploads/properties/4/2db26f639d2c4e89b68d4b54ad8134ba.mp4'


def _property(owner_id: int, property_id: int, title: str, property_type: str, listing_type: str, price: int, location: str, city: str, state: str, bedrooms: int, bathrooms: int, area: int, amenities: list[str]) -> dict:
    return {
        'id': property_id, 'owner_id': owner_id, 'title': title,
        'description': f'{title} offers professionally managed spaces, strong connectivity, and a complete media tour for prospective buyers and tenants.',
        'listing_type': listing_type, 'property_type': property_type, 'price': price,
        'negotiable_price': price if listing_type == 'rent' else int(price * 0.96),
        'location': location, 'city': city, 'state': state, 'bedrooms': bedrooms,
        'bathrooms': bathrooms, 'area': area, 'amenities': json.dumps(amenities),
        'images': json.dumps([IMAGE_ONE, IMAGE_TWO]), 'video_path': VIDEO,
        'map_location': f'https://maps.google.com/?q={location.replace(" ", "+")}+{city.replace(" ", "+")}',
    }


def upgrade() -> None:
    connection = op.get_bind()
    admin_id = connection.execute(sa.text("SELECT id FROM users WHERE role = 'admin' ORDER BY id LIMIT 1")).scalar_one()
    employee_ids = list(connection.execute(sa.text("SELECT id FROM users WHERE role = 'employee' ORDER BY id LIMIT 3")).scalars())
    records = [
        _property(admin_id, 1001, 'Admin Signature Villa in Jubilee Hills', 'Villa', 'sale', 28500000, 'Jubilee Hills', 'Hyderabad', 'Telangana', 4, 4, 3600, ['Swimming Pool', 'Gymnasium', '24/7 Security']),
        _property(admin_id, 1002, 'Admin Premium Office in Hitech City', 'Commercial', 'lease', 180000, 'Hitech City', 'Hyderabad', 'Telangana', 0, 2, 2400, ['Power Backup', 'Covered Parking', '24/7 Security']),
        _property(admin_id, 1003, 'Admin Waterfront Apartment', 'Apartment', 'sale', 12500000, 'Gachibowli', 'Hyderabad', 'Telangana', 3, 3, 1850, ['Swimming Pool', 'Gymnasium', 'Covered Parking']),
    ]
    employee_listings = [
        ('Employee Managed 2BHK in Kondapur', 'Apartment', 'sale', 9800000, 'Kondapur', 2, 2, 1450, ['Gymnasium', 'Covered Parking', 'Lift']),
        ('Employee Rental Home in Madhapur', 'Independent House', 'rent', 65000, 'Madhapur', 3, 3, 2100, ['24/7 Security', 'Covered Parking', 'Power Backup']),
        ('Employee Commercial Space in Begumpet', 'Commercial', 'lease', 125000, 'Begumpet', 0, 2, 1750, ['Power Backup', 'Lift', '24/7 Security']),
    ]
    for index, employee_id in enumerate(employee_ids):
        title, property_type, listing_type, price, location, bedrooms, bathrooms, area, amenities = employee_listings[index]
        records.append(_property(employee_id, 1010 + index, title, property_type, listing_type, price, location, 'Hyderabad', 'Telangana', bedrooms, bathrooms, area, amenities))

    statement = sa.text("""
        INSERT INTO properties (
            id, owner_id, title, description, listing_type, property_type, price,
            is_negotiable, negotiable_price, currency, location, city, state, country,
            bedrooms, bathrooms, area, area_unit, furnished, parking, year_built,
            amenities, images, video_path, map_location, status
        ) VALUES (
            :id, :owner_id, :title, :description, :listing_type, :property_type, :price,
            TRUE, :negotiable_price, 'INR', :location, :city, :state, 'India',
            :bedrooms, :bathrooms, :area, 'sqft', 'Yes', 1, 2024,
            CAST(:amenities AS JSON), CAST(:images AS JSON), :video_path, :map_location, 'verified'
        ) ON CONFLICT (id) DO NOTHING
    """)
    connection.execute(statement, records)
    connection.execute(sa.text("SELECT setval(pg_get_serial_sequence('properties', 'id'), GREATEST(COALESCE((SELECT MAX(id) FROM properties), 1), 1), true)"))


def downgrade() -> None:
    op.execute(sa.text('DELETE FROM properties WHERE id BETWEEN 1001 AND 1012'))
