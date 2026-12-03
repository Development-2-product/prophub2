import secrets

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..db import get_db
from ..dependencies import require_roles
from ..email_service import send_employee_credentials
from ..models import EmployeeProfile, User
from ..schemas import EmployeeCreateRequest, EmployeeResponse
from ..security import hash_password

router = APIRouter(prefix='/api/admin/employees', tags=['employees'])


def _employee_response(user: User, profile: EmployeeProfile) -> dict:
    return {**{field: getattr(user, field) for field in ('id', 'email', 'account_status', 'is_active')}, 'role': user.role or 'employee', **{field: getattr(profile, field) for field in ('full_name', 'employee_id', 'phone', 'department', 'designation', 'state', 'city', 'work_location')}}


@router.post('', response_model=EmployeeResponse, status_code=status.HTTP_201_CREATED)
def create_employee(payload: EmployeeCreateRequest, admin: User = Depends(require_roles('admin')), db: Session = Depends(get_db)) -> dict:
    email = payload.email.lower()
    if db.scalar(select(User).where(User.email == email)) is not None:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail='Email is already registered')
    if db.scalar(select(EmployeeProfile).where(EmployeeProfile.employee_id == payload.employee_id)) is not None:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail='Employee ID is already registered')
    temporary_password = secrets.token_urlsafe(12)
    employee = User(email=email, password_hash=hash_password(temporary_password), role='employee', account_status='approved', is_active=True)
    db.add(employee)
    db.flush()
    profile_data = payload.model_dump(exclude={'email'})
    profile = EmployeeProfile(user_id=employee.id, created_by_admin_id=admin.id, **profile_data)
    db.add(profile)
    try:
        send_employee_credentials(recipient=email, full_name=payload.full_name, employee_id=payload.employee_id, temporary_password=temporary_password, work_location=payload.work_location)
        db.commit()
    except Exception as exc:
        db.rollback()
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail=f'Employee was not created because the onboarding email could not be sent: {exc}') from None
    return _employee_response(employee, profile)


@router.get('', response_model=list[EmployeeResponse])
def list_employees(admin: User = Depends(require_roles('admin')), db: Session = Depends(get_db)) -> list[dict]:
    rows = db.execute(select(User, EmployeeProfile).join(EmployeeProfile, EmployeeProfile.user_id == User.id).order_by(User.created_at.desc())).all()
    return [_employee_response(user, profile) for user, profile in rows]
