-- Run manually once in the PostgreSQL prop_hub database.
-- The application does not execute this file automatically.

ALTER TABLE properties
    ADD COLUMN IF NOT EXISTS is_negotiable BOOLEAN NOT NULL DEFAULT FALSE,
    ADD COLUMN IF NOT EXISTS negotiable_price DECIMAL(18,2) NULL,
    ADD COLUMN IF NOT EXISTS rent_advance_months INT NULL;
