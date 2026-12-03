import logging
import time

from fastapi import Depends, FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from starlette.middleware.trustedhost import TrustedHostMiddleware
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles
from sqlalchemy import text
from sqlalchemy.exc import OperationalError

from .config import settings, trusted_hosts
from .dependencies import get_current_user
from .db import SessionLocal, get_db
from .models import AuditLog, User
from .security import decode_access_token
from .routers.amenities import router as amenities_router
from .routers.audit import router as audit_router
from .routers.locations import cities_router, router as locations_router, states_router
from .routers.employees import router as employees_router
from .routers.reviews import router as reviews_router
from .routers.auth import router as auth_router
from .routers.categories import router as categories_router
from .routers.properties import public_router as public_properties_router
from .routers.properties import router as properties_router
from .routers.properties import owner_router as owner_properties_router
from .routers.wishlist import router as wishlist_router
from .routers.admin_users import router as admin_users_router
from .routers.admin_user_approvals import router as admin_user_approvals_router
from .routers.payments import router as payments_router
from .routers.employee_property_owners import employee_router as employee_property_owners_router, admin_router as admin_employee_property_owners_router
from .schemas import UserResponse

app = FastAPI(title='PropHub API', version='1.0.0')
# Use Uvicorn's configured console handler so request logs are visible in CMD.
logger = logging.getLogger('uvicorn.error')


app.add_middleware(TrustedHostMiddleware, allowed_hosts=trusted_hosts)


@app.middleware('http')
async def request_logging_middleware(request: Request, call_next):
    started = time.perf_counter()
    content_length = request.headers.get('content-length')
    if content_length:
        try:
            request_size = int(content_length)
        except ValueError:
            return JSONResponse(status_code=400, content={'detail': 'Invalid Content-Length header'})
        if request_size < 0:
            return JSONResponse(status_code=400, content={'detail': 'Invalid Content-Length header'})
        if request_size > settings.max_request_bytes:
            return JSONResponse(status_code=413, content={'detail': 'Request payload is too large'})
    try:
        response = await call_next(request)
    except Exception:
        elapsed_ms = (time.perf_counter() - started) * 1000
        logger.exception('%s %s -> 500 (%.1f ms)', request.method, request.url.path, elapsed_ms)
        raise
    elapsed_ms = (time.perf_counter() - started) * 1000
    logger.info('%s %s -> %s (%.1f ms)', request.method, request.url.path, response.status_code, elapsed_ms)
    if request.url.path.startswith('/api/') and request.method != 'OPTIONS':
        actor_user_id = None
        authorization = request.headers.get('authorization', '')
        if authorization.lower().startswith('bearer '):
            try:
                actor_user_id = int(decode_access_token(authorization[7:])['sub'])
            except Exception:
                actor_user_id = None
        try:
            with SessionLocal() as audit_db:
                audit_db.add(AuditLog(
                    actor_user_id=actor_user_id,
                    action=request.method,
                    path=request.url.path,
                    status_code=response.status_code,
                    ip_address=request.client.host if request.client else None,
                    user_agent=request.headers.get('user-agent', '')[:500] or None,
                    # Keep audit metadata useful without persisting arbitrary query values.
                    details={'query_keys': sorted(set(request.query_params.keys()))},
                ))
                audit_db.commit()
        except Exception:
            logger.exception('Could not persist audit log for %s %s', request.method, request.url.path)
    return response


@app.exception_handler(OperationalError)
async def database_error_handler(request: Request, exc: OperationalError) -> JSONResponse:
    return JSONResponse(
        status_code=503,
        content={'detail': 'Database is unavailable. Start the PostgreSQL Docker container and try again.'},
    )


settings.upload_dir.mkdir(parents=True, exist_ok=True)
app.mount('/uploads', StaticFiles(directory=settings.upload_dir), name='uploads')
app.add_middleware(
    CORSMiddleware,
    allow_origins=['*'],
    allow_credentials=False,
    allow_methods=['*'],
    allow_headers=['*'],
)
app.include_router(auth_router)
app.include_router(categories_router)
app.include_router(amenities_router)
app.include_router(audit_router)
app.include_router(locations_router)
app.include_router(states_router)
app.include_router(cities_router)
app.include_router(employees_router)
app.include_router(reviews_router)
app.include_router(properties_router)
app.include_router(owner_properties_router)
app.include_router(public_properties_router)
app.include_router(wishlist_router)
app.include_router(admin_users_router)
app.include_router(admin_user_approvals_router)
app.include_router(payments_router)
app.include_router(employee_property_owners_router)
app.include_router(admin_employee_property_owners_router)


@app.get('/health')
def health(db=Depends(get_db)) -> dict[str, str]:
    db.execute(text('SELECT 1'))
    return {'status': 'ok', 'database': 'ok'}


@app.get('/api/auth/me', response_model=UserResponse)
def current_user(user: User = Depends(get_current_user)) -> User:
    return user
