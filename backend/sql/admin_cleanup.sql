-- Optional destructive cleanup for PostgreSQL. Run manually only if you intend to remove
-- every admin account and every property posted by an admin.
START TRANSACTION;
DELETE FROM properties
WHERE owner_id IN (SELECT id FROM users WHERE role = 'admin');
DELETE FROM users WHERE role = 'admin';
COMMIT;
