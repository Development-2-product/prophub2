-- Optional category data. Run manually only after reviewing it.
-- The application creates the property_categories table, but never inserts rows.

INSERT INTO property_categories (name, slug, is_active) VALUES
('Apartment', 'apartment', TRUE),
('Villa', 'villa', TRUE),
('Commercial', 'commercial', TRUE),
('Penthouse', 'penthouse', TRUE),
('Townhouse', 'townhouse', TRUE),
('Land', 'land', TRUE),
('Office', 'office', TRUE),
('Plot', 'plot', TRUE),
('Farmhouse', 'farmhouse', TRUE),
('Warehouse', 'warehouse', TRUE),
('Retail', 'retail', TRUE),
('Industrial', 'industrial', TRUE),
('Co-working', 'co-working', TRUE),
('Hotel', 'hotel', TRUE),
('Other', 'other', TRUE)
ON CONFLICT (name) DO UPDATE SET is_active = EXCLUDED.is_active;
