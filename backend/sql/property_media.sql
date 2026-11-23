-- Run manually once in the PostgreSQL prop_hub database.
-- This is not a migration and the application will not execute it.

ALTER TABLE properties
    ADD COLUMN IF NOT EXISTS video_path VARCHAR(500) NULL,
    ADD COLUMN IF NOT EXISTS map_location VARCHAR(500) NULL;
