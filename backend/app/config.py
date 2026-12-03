import os
from pathlib import Path
from dataclasses import dataclass

from dotenv import load_dotenv

load_dotenv()


@dataclass(frozen=True)
class Settings:
    database_url: str = os.getenv('DATABASE_URL', '')
    database_pool_size: int = int(os.getenv('DATABASE_POOL_SIZE', '10'))
    database_max_overflow: int = int(os.getenv('DATABASE_MAX_OVERFLOW', '20'))
    database_pool_timeout: int = int(os.getenv('DATABASE_POOL_TIMEOUT', '30'))
    database_pool_recycle: int = int(os.getenv('DATABASE_POOL_RECYCLE', '1800'))
    max_request_bytes: int = int(os.getenv('MAX_REQUEST_BYTES', str(120 * 1024 * 1024)))
    trusted_hosts: str = os.getenv('TRUSTED_HOSTS', '127.0.0.1,localhost')
    jwt_secret: str = os.getenv('JWT_SECRET', '')
    jwt_algorithm: str = os.getenv('JWT_ALGORITHM', 'HS256')
    access_token_expire_minutes: int = int(os.getenv('ACCESS_TOKEN_EXPIRE_MINUTES', '60'))
    frontend_origin: str = os.getenv('FRONTEND_ORIGIN', 'http://localhost:5173')
    admin_email: str = os.getenv('ADMIN_EMAIL', 'admin@gmail.com').lower()
    google_client_id: str = os.getenv('GOOGLE_CLIENT_ID', '')
    google_client_secret: str = os.getenv('GOOGLE_CLIENT_SECRET', '')
    google_redirect_uri: str = os.getenv('GOOGLE_REDIRECT_URI', 'http://127.0.0.1:8000/api/auth/google/callback')
    smtp_host: str = os.getenv('SMTP_HOST', 'smtp.gmail.com')
    smtp_port: int = int(os.getenv('SMTP_PORT', '587'))
    smtp_username: str = os.getenv('SMTP_USERNAME', '')
    smtp_password: str = os.getenv('SMTP_PASSWORD', '')
    smtp_sender_email: str = os.getenv('SMTP_SENDER_EMAIL', '')
    smtp_use_tls: bool = os.getenv('SMTP_USE_TLS', 'true').lower() == 'true'
    smtp_require_auth: bool = os.getenv('SMTP_REQUIRE_AUTH', 'true').lower() == 'true'
    razorpay_key_id: str = os.getenv('RAZORPAY_KEY_ID', '')
    razorpay_key_secret: str = os.getenv('RAZORPAY_KEY_SECRET', '')
    razorpay_api_url: str = os.getenv('RAZORPAY_API_URL', 'https://api.razorpay.com/v1')
    upload_dir: Path = Path(__file__).resolve().parents[1] / 'uploads'


settings = Settings()

# Vite is commonly opened as either localhost or 127.0.0.1 during local development.
# FRONTEND_ORIGINS can be used for additional deployed frontend origins.
configured_frontend_origins = os.getenv('FRONTEND_ORIGINS', '')
frontend_origins = list(dict.fromkeys(
    [settings.frontend_origin, 'http://localhost:5173', 'http://127.0.0.1:5173']
    + [origin.strip() for origin in configured_frontend_origins.split(',') if origin.strip()]
))
trusted_hosts = [host.strip() for host in settings.trusted_hosts.split(',') if host.strip()]

if not settings.database_url:
    raise RuntimeError('DATABASE_URL is required')
if len(settings.jwt_secret) < 32:
    raise RuntimeError('JWT_SECRET must be at least 32 characters long')
