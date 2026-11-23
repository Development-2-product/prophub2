# PropHub FastAPI authentication

This backend uses FastAPI, SQLAlchemy, PostgreSQL, Docker, and Alembic migrations. Database tables and reference data are created by migrations.

## Endpoints

- `POST /api/auth/register` — creates a normal `user` account.
- `POST /api/auth/login` — returns a JWT bearer token for `admin`, `client`, or `user` accounts.
- `GET /api/auth/me` — validates the bearer token and returns the current account.
- `PUT /api/auth/profile` — lets the authenticated account update its email or password.
- `POST /api/admin/properties` — admin-only property creation; records are verified immediately.
- `GET /api/admin/properties` — admin-only list of the current admin's property posts.
- `PUT /api/admin/properties/{id}` — edit an admin property.
- `DELETE /api/admin/properties/{id}` — delete an admin property and its uploaded media.
- `POST /api/admin/properties/{id}/media` — upload multiple images, one video, and map location.
- `GET /api/properties` — public list of verified property posts.
- `GET /health` — health check.

Send the token on protected requests as:

```text
Authorization: Bearer <access_token>
```

## Audit logging and security

`GET /api/admin/audit-logs` is available to administrators. The API logs requests in CMD and persists method, path, status, actor, IP, user-agent, and safe query-key metadata. Request bodies and query values are not stored. Oversized requests and invalid `Content-Length` headers are rejected, trusted hosts are enforced, and registration/profile passwords must contain letters and numbers.

## Local setup

1. Start PostgreSQL in Docker from the repository root:

```powershell
docker compose up -d db
```

The container uses PostgreSQL port `5432` internally and host port `55432` to avoid conflicts with an existing local PostgreSQL installation.

For local development, CORS allows both `http://localhost:5173` and `http://127.0.0.1:5173`. Additional frontend origins can be added through `FRONTEND_ORIGINS`.

2. Copy `.env.example` to `.env` and set a random JWT secret of at least 32 characters.
3. From this directory, create a virtual environment and install dependencies:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

4. Apply the schema and seed data:

```powershell
alembic upgrade head
```

This applies both migrations: the initial schema/reference data migration and the demo-property migration. The demo records include four verified properties, map links, image URLs, and an MP4 video URL. The media files are served from `backend/uploads` and are not stored as database BLOBs.

5. Start the API:

```powershell
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Swagger documentation will be available at `http://127.0.0.1:8000/docs`.

To stop the database:

```powershell
docker compose down
```

The database data is stored in the Docker volume `postgres_data`. To remove the database data as well, use `docker compose down -v`.

Employee onboarding uses the external SMTP service configured in `backend/.env`. Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USERNAME`, `SMTP_PASSWORD`, `SMTP_SENDER_EMAIL`, `SMTP_USE_TLS`, and `SMTP_REQUIRE_AUTH` before creating employees. For Gmail, use an App Password rather than your normal account password.

If Gmail reports `Connection unexpectedly closed`, the container has reached Gmail and completed TLS, but Gmail rejected or closed the authenticated SMTP session. Enable 2-Step Verification, create a new Gmail App Password, copy it without spaces, update `SMTP_PASSWORD`, and restart Docker. Do not use the normal Gmail account password. Employee creation is rolled back when SMTP delivery fails, so an employee is not left with missing onboarding credentials.

## CMD startup

To start PostgreSQL, FastAPI, and the React frontend together with one command, run this from the repository root:

```bat
cd /d D:\react\Real_Estate-main
docker compose up --build
```

This keeps all database, migration, backend, frontend, and SMTP connection logs in the same CMD window. Open `http://localhost:5173` for the application and `http://localhost:8000/docs` for the API. Stop all services with `Ctrl+C`.

```bat
cd /d D:\react\Real_Estate-main
docker compose up -d db
cd /d D:\react\Real_Estate-main\backend
call .venv\Scripts\activate.bat
alembic upgrade head
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Run the complete API test from another CMD window:

```bat
cd /d D:\react\Real_Estate-main\backend
set API_URL=http://127.0.0.1:8000
python scripts\api_smoke_test.py
```

For production, replace the development JWT secret and Google credentials, use HTTPS, restrict `TRUSTED_HOSTS` and `FRONTEND_ORIGINS` to deployed domains, configure authenticated SMTP, and add reverse-proxy rate limiting.

## Local demo accounts

The current local seed migration removes property records and creates or refreshes these accounts. The customer account uses the API's `user` role:

```text
admin@gmail.com     / Admin@12345       (admin)
customer@gmail.com  / Customer@12345    (user/customer)
owner@gmail.com     / Owner@12345       (owner)
employee@gmail.com  / Employee@12345    (employee)
```

The property form loads the full amenities catalog from `/api/amenities` and supports selecting multiple amenities. Selected amenities are stored as a list on each property.
