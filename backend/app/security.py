import base64
import hashlib
import hmac
import secrets
from datetime import datetime, timedelta, timezone

import jwt

from .config import settings

PBKDF2_ITERATIONS = 600_000


def hash_password(password: str) -> str:
    salt = secrets.token_bytes(16)
    digest = hashlib.pbkdf2_hmac('sha256', password.encode(), salt, PBKDF2_ITERATIONS, 32)
    encode = lambda value: base64.urlsafe_b64encode(value).decode().rstrip('=')
    return f'pbkdf2_sha256${PBKDF2_ITERATIONS}${encode(salt)}${encode(digest)}'


def verify_password(password: str, encoded: str) -> bool:
    try:
        algorithm, iterations, salt_value, digest_value = encoded.split('$')
        if algorithm != 'pbkdf2_sha256':
            return False
        decode = lambda value: base64.urlsafe_b64decode(value + '=' * (-len(value) % 4))
        expected = hashlib.pbkdf2_hmac('sha256', password.encode(), decode(salt_value), int(iterations), 32)
        return hmac.compare_digest(expected, decode(digest_value))
    except (ValueError, TypeError):
        return False


def create_access_token(user_id: int, role: str) -> str:
    expires = datetime.now(timezone.utc) + timedelta(minutes=settings.access_token_expire_minutes)
    return jwt.encode({'sub': str(user_id), 'role': role, 'exp': expires}, settings.jwt_secret, algorithm=settings.jwt_algorithm)


def decode_access_token(token: str) -> dict:
    return jwt.decode(token, settings.jwt_secret, algorithms=[settings.jwt_algorithm])


def create_google_state() -> str:
    expires = datetime.now(timezone.utc) + timedelta(minutes=10)
    return jwt.encode({'purpose': 'google_oauth', 'exp': expires}, settings.jwt_secret, algorithm=settings.jwt_algorithm)


def verify_google_state(state: str) -> bool:
    try:
        return decode_access_token(state).get('purpose') == 'google_oauth'
    except jwt.InvalidTokenError:
        return False
