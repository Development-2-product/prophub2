-- Run manually only if employee_profiles already exists from the older schema.
-- New installations create these columns automatically when FastAPI starts.
ALTER TABLE employee_profiles
    ADD COLUMN IF NOT EXISTS full_name VARCHAR(150) NOT NULL DEFAULT '',
    ADD COLUMN IF NOT EXISTS employee_id VARCHAR(50) NULL,
    ADD COLUMN IF NOT EXISTS phone VARCHAR(30) NULL,
    ADD COLUMN IF NOT EXISTS department VARCHAR(100) NULL,
    ADD COLUMN IF NOT EXISTS designation VARCHAR(100) NULL,
    ADD COLUMN IF NOT EXISTS state VARCHAR(100) NULL,
    ADD COLUMN IF NOT EXISTS city VARCHAR(100) NULL,
    ADD COLUMN IF NOT EXISTS work_location VARCHAR(255) NULL;

UPDATE employee_profiles SET employee_id = 'EMP-' || id::text WHERE employee_id IS NULL;

ALTER TABLE employee_profiles
    ALTER COLUMN employee_id SET NOT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS uq_employee_profiles_employee_id
    ON employee_profiles(employee_id);
