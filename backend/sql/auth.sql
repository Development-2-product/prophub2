-- Run these statements manually in the PostgreSQL database you choose.
-- The FastAPI application never creates or changes tables automatically.

CREATE TABLE IF NOT EXISTS users (
    id BIGSERIAL PRIMARY KEY,
    email VARCHAR(255) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'user' CHECK (role IN ('admin', 'employee', 'owner', 'user')),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_users_email UNIQUE (email)
);

-- Sample admin account requested by the project owner.
-- Password: 12345678
-- Run this INSERT only when you explicitly want to create the sample admin.
INSERT INTO users (email, password_hash, role, is_active)
VALUES (
    'admin@gmail.com',
    'pbkdf2_sha256$600000$cHJvcGh1Yi1hZG1pbi1zYWx0$yxd16C6AspceAC8-SpFwrrqq7Usf9GzXcuhAcxFEHYs',
    'admin',
    TRUE
)
ON CONFLICT (email) DO NOTHING;

CREATE TABLE IF NOT EXISTS properties (
    id BIGSERIAL PRIMARY KEY,
    owner_id BIGINT NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    listing_type VARCHAR(20) NOT NULL CHECK (listing_type IN ('sale', 'rent', 'lease')),
    property_type VARCHAR(30) NOT NULL,
    price DECIMAL(18,2) NOT NULL,
    is_negotiable BOOLEAN NOT NULL DEFAULT FALSE,
    negotiable_price DECIMAL(18,2) NULL,
    rent_advance_months INT NULL,
    currency CHAR(3) NOT NULL DEFAULT 'INR',
    location VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100) NULL,
    country VARCHAR(100) NOT NULL,
    bedrooms INT NOT NULL DEFAULT 0,
    bathrooms INT NOT NULL DEFAULT 0,
    area DECIMAL(14,2) NOT NULL,
    area_unit VARCHAR(20) NOT NULL DEFAULT 'sqft',
    furnished VARCHAR(30) NULL,
    parking INT NOT NULL DEFAULT 0,
    year_built INT NULL,
    amenities JSON NOT NULL,
    images JSON NOT NULL,
    video_path VARCHAR(500) NULL,
    map_location VARCHAR(500) NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'verified' CHECK (status IN ('pending', 'verified', 'rejected')),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_properties_owner FOREIGN KEY (owner_id) REFERENCES users(id)
);

CREATE INDEX IF NOT EXISTS idx_properties_owner_id ON properties(owner_id);
CREATE INDEX IF NOT EXISTS idx_properties_status ON properties(status);
