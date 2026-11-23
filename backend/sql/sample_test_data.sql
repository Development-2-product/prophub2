-- Optional test data. Run manually only in the prop_hub database.
-- This file is never executed automatically by the application.

INSERT INTO property_categories (name, slug, is_active)
VALUES
('Apartment', 'apartment', TRUE),
('Villa', 'villa', TRUE),
('Independent House', 'independent-house', TRUE)
ON CONFLICT (name) DO UPDATE SET is_active = EXCLUDED.is_active;

INSERT INTO amenities (name, slug, is_active)
VALUES
('Swimming Pool', 'swimming-pool', TRUE),
('Gymnasium', 'gymnasium', TRUE),
('Covered Parking', 'covered-parking', TRUE),
('24/7 Security', '24-7-security', TRUE)
ON CONFLICT (name) DO UPDATE SET is_active = EXCLUDED.is_active;

INSERT INTO properties (
    owner_id, title, description, listing_type, property_type, price,
    is_negotiable, negotiable_price, rent_advance_months, currency,
    location, city, state, country, bedrooms, bathrooms, area, area_unit,
    furnished, parking, year_built, amenities, images, video_path,
    map_location, status
)
SELECT
    id,
    'Sample verified apartment',
    'Sample property used for testing the admin and public property APIs.',
    'sale',
    'Apartment',
    8500000,
    TRUE,
    8200000,
    NULL,
    'INR',
    'Indiranagar',
    'Bengaluru',
    'Karnataka',
    'India',
    2,
    2,
    1250,
    'sqft',
    'Semi-Furnished',
    1,
    2022,
    '["Swimming Pool", "Gymnasium", "Covered Parking"]'::json,
    '[]'::json,
    NULL,
    'https://maps.google.com/?q=Indiranagar+Bengaluru',
    'verified'
FROM users
WHERE email = 'admin@gmail.com'
LIMIT 1;
