"""Seed demo properties, maps, images, and video references."""

import json

from alembic import op
import sqlalchemy as sa

revision = '20261113_0002'
down_revision = '20261113_0001'
branch_labels = None
depends_on = None


DEMO_PROPERTIES = [
    {
        'id': 1,
        'title': 'Modern 2BHK Apartment in Indiranagar',
        'description': 'A bright, fully serviced apartment close to cafes, offices, and Bengaluru Metro access.',
        'listing_type': 'sale',
        'property_type': 'Apartment',
        'price': 8500000,
        'negotiable_price': 8200000,
        'location': 'Indiranagar',
        'city': 'Bengaluru',
        'state': 'Karnataka',
        'bedrooms': 2,
        'bathrooms': 2,
        'area': 1250,
        'furnished': 'Semi-Furnished',
        'parking': 1,
        'year_built': 2022,
        'amenities': ['Swimming Pool', 'Gymnasium', 'Covered Parking'],
        'images': ['/uploads/properties/4/5ca0663eb778427f8123752bc1fc37af.jpg'],
        'video_path': None,
        'map_location': 'https://maps.google.com/?q=Indiranagar+Bengaluru',
    },
    {
        'id': 2,
        'title': 'Contemporary Villa in Whitefield',
        'description': 'Spacious family villa with landscaped outdoor space in a secure residential community.',
        'listing_type': 'sale',
        'property_type': 'Villa',
        'price': 18500000,
        'negotiable_price': 18000000,
        'location': 'Whitefield',
        'city': 'Bengaluru',
        'state': 'Karnataka',
        'bedrooms': 4,
        'bathrooms': 4,
        'area': 2850,
        'furnished': 'Furnished',
        'parking': 2,
        'year_built': 2021,
        'amenities': ['24/7 Security', 'Covered Parking', 'Swimming Pool'],
        'images': ['/uploads/properties/4/e376436e539849d3bf45877d0888400f.jpg'],
        'video_path': None,
        'map_location': 'https://maps.google.com/?q=Whitefield+Bengaluru',
    },
    {
        'id': 3,
        'title': 'Premium Rental Home in Koramangala',
        'description': 'Move-in-ready home with generous rooms and convenient access to central Bengaluru.',
        'listing_type': 'rent',
        'property_type': 'Independent House',
        'price': 75000,
        'negotiable_price': 70000,
        'location': 'Koramangala',
        'city': 'Bengaluru',
        'state': 'Karnataka',
        'bedrooms': 3,
        'bathrooms': 3,
        'area': 2100,
        'furnished': 'Furnished',
        'parking': 1,
        'year_built': 2019,
        'amenities': ['Gymnasium', 'Covered Parking', '24/7 Security'],
        'images': [
            '/uploads/properties/4/5ca0663eb778427f8123752bc1fc37af.jpg',
            '/uploads/properties/4/e376436e539849d3bf45877d0888400f.jpg',
        ],
        'video_path': None,
        'map_location': 'https://maps.google.com/?q=Koramangala+Bengaluru',
    },
    {
        'id': 4,
        'title': 'Luxury Apartment with Video Tour',
        'description': 'A premium verified apartment with a complete video tour, modern amenities, and city views.',
        'listing_type': 'sale',
        'property_type': 'Penthouse',
        'price': 24500000,
        'negotiable_price': 23500000,
        'location': 'Hebbal',
        'city': 'Bengaluru',
        'state': 'Karnataka',
        'bedrooms': 3,
        'bathrooms': 3,
        'area': 3200,
        'furnished': 'Furnished',
        'parking': 2,
        'year_built': 2023,
        'amenities': ['Swimming Pool', 'Gymnasium', 'Covered Parking', '24/7 Security'],
        'images': [
            '/uploads/properties/4/5ca0663eb778427f8123752bc1fc37af.jpg',
            '/uploads/properties/4/e376436e539849d3bf45877d0888400f.jpg',
        ],
        'video_path': '/uploads/properties/4/2db26f639d2c4e89b68d4b54ad8134ba.mp4',
        'map_location': 'https://maps.google.com/?q=Hebbal+Bengaluru',
    },
]


def upgrade() -> None:
    connection = op.get_bind()
    owner_id = connection.execute(
        sa.text("SELECT id FROM users WHERE email = 'admin@gmail.com' LIMIT 1")
    ).scalar_one()

    statement = sa.text(
        """
        INSERT INTO properties (
            id, owner_id, title, description, listing_type, property_type, price,
            is_negotiable, negotiable_price, currency, location, city, state, country,
            bedrooms, bathrooms, area, area_unit, furnished, parking, year_built,
            amenities, images, video_path, map_location, status
        ) VALUES (
            :id, :owner_id, :title, :description, :listing_type, :property_type, :price,
            TRUE, :negotiable_price, 'INR', :location, :city, :state, 'India',
            :bedrooms, :bathrooms, :area, 'sqft', :furnished, :parking, :year_built,
            CAST(:amenities AS JSON), CAST(:images AS JSON), :video_path, :map_location, 'verified'
        )
        ON CONFLICT (id) DO NOTHING
        """
    )
    connection.execute(statement, [
        {
            **property_data,
            'owner_id': owner_id,
            'amenities': json.dumps(property_data['amenities']),
            'images': json.dumps(property_data['images']),
        }
        for property_data in DEMO_PROPERTIES
    ])
    connection.execute(sa.text(
        "SELECT setval(pg_get_serial_sequence('properties', 'id'), "
        "GREATEST(COALESCE((SELECT MAX(id) FROM properties), 1), 1), true)"
    ))


def downgrade() -> None:
    connection = op.get_bind()
    connection.execute(sa.text(
        "DELETE FROM properties WHERE id IN (1, 2, 3, 4)"
    ))
