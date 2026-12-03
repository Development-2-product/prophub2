from urllib.parse import urlencode
import secrets

import httpx
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.responses import RedirectResponse
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from ..config import settings
from ..db import get_db
from ..dependencies import get_current_user
from ..models import EmployeeProfile, OAuthAccount, User
from ..schemas import LoginRequest, ProfileUpdateRequest, RegisterRequest, TokenResponse, UserResponse
from ..security import create_access_token, create_google_state, hash_password, verify_google_state, verify_password

router = APIRouter(prefix='/api/auth', tags=['authentication'])


@router.post('/register', response_model=UserResponse, status_code=status.HTTP_201_CREATED)
def register(payload: RegisterRequest, db: Session = Depends(get_db)) -> User:
    email = payload.email.lower()
    if email == settings.admin_email:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail='The administrator account cannot be created through registration')
    if db.scalar(select(User).where(User.email == email)) is not None:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail='Email is already registered')

    user = User(email=email, password_hash=hash_password(payload.password), role='user', account_status='pending', is_active=True)
    db.add(user)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail='Email is already registered') from None
    db.refresh(user)
    return user


@router.get('/google/login')
def google_login() -> RedirectResponse:
    if not settings.google_client_id or not settings.google_client_secret:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail='Google authentication is not configured. Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET to backend/.env, then restart Uvicorn.',
        )
    query = urlencode({
        'client_id': settings.google_client_id,
        'redirect_uri': settings.google_redirect_uri,
        'response_type': 'code',
        'scope': 'openid email profile',
        'access_type': 'offline',
        'prompt': 'select_account',
        'state': create_google_state(),
    })
    return RedirectResponse(f'https://accounts.google.com/o/oauth2/v2/auth?{query}')


@router.get('/google/status')
def google_status() -> dict[str, bool]:
    """Expose only whether OAuth is configured; never expose client secrets."""
    return {'configured': bool(settings.google_client_id and settings.google_client_secret)}


@router.get('/google/callback')
async def google_callback(code: str, state: str, db: Session = Depends(get_db)) -> RedirectResponse:
    if not verify_google_state(state):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail='Invalid Google authentication state')
    async with httpx.AsyncClient(timeout=15) as client:
        token_response = await client.post('https://oauth2.googleapis.com/token', data={
            'code': code,
            'client_id': settings.google_client_id,
            'client_secret': settings.google_client_secret,
            'redirect_uri': settings.google_redirect_uri,
            'grant_type': 'authorization_code',
        })
        if token_response.is_error:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail='Google token exchange failed')
        google_token = token_response.json().get('access_token')
        profile_response = await client.get('https://openidconnect.googleapis.com/v1/userinfo', headers={'Authorization': f'Bearer {google_token}'})
        if profile_response.is_error:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail='Google profile lookup failed')
        profile = profile_response.json()

    email = str(profile.get('email', '')).lower()
    provider_user_id = str(profile.get('sub', ''))
    if not email or not provider_user_id or profile.get('email_verified') is False:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail='Google account email is not verified')

    account = db.scalar(select(OAuthAccount).where(OAuthAccount.provider == 'google', OAuthAccount.provider_user_id == provider_user_id))
    user = db.get(User, account.user_id) if account else db.scalar(select(User).where(User.email == email))
    if user is None:
        user = User(email=email, password_hash=hash_password(secrets.token_urlsafe(32)), role='user', account_status='pending', is_active=True)
        db.add(user)
        db.flush()
    if email == settings.admin_email:
        user.role = 'admin'
        user.account_status = 'approved'
    if account is None:
        db.add(OAuthAccount(user_id=user.id, provider='google', provider_user_id=provider_user_id, provider_email=email))
    db.commit()
    token = create_access_token(user.id, user.role)
    return RedirectResponse(f'{settings.frontend_origin}/portal#access_token={token}')


@router.post('/login', response_model=TokenResponse)
def login(payload: LoginRequest, db: Session = Depends(get_db)) -> TokenResponse:
    user = db.scalar(select(User).where(User.email == payload.email.lower()))
    if user is None or not user.is_active or not verify_password(payload.password, user.password_hash):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail='Invalid email or password')

    role = user.role
    if role == '' and db.scalar(select(EmployeeProfile.id).where(EmployeeProfile.user_id == user.id)) is not None:
        role = 'employee'
        user.role = role

    return TokenResponse(
        access_token=create_access_token(user.id, role),
        expires_in=settings.access_token_expire_minutes * 60,
        user=user,
    )


@router.put('/profile', response_model=UserResponse)
def update_profile(payload: ProfileUpdateRequest, user: User = Depends(get_current_user), db: Session = Depends(get_db)) -> User:
    if payload.email is not None:
        email = payload.email.lower()
        existing = db.scalar(select(User).where(User.email == email, User.id != user.id))
        if existing is not None:
            raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail='Email is already registered')
        user.email = email
    if payload.password is not None:
        user.password_hash = hash_password(payload.password)
    db.commit()
    db.refresh(user)
    return user
