#!/bin/sh
set -eu

echo "Applying database migrations and seed data..."
alembic upgrade head
echo "Database migrations and seed data completed."

exec uvicorn app.main:app --host 0.0.0.0 --port 8000
