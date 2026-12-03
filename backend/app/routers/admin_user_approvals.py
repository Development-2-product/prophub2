from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import exists, select
from sqlalchemy.orm import Session

from ..db import get_db
from ..dependencies import require_roles
from ..models import Property, User
from ..schemas import UserResponse

router = APIRouter(prefix='/api/admin/user-approvals', tags=['user approvals'])


def _promote_if_eligible(user: User, db: Session) -> None:
    if user.role == 'user' and user.account_status == 'approved' and db.scalar(select(exists().where(Property.owner_id == user.id, Property.status == 'verified'))):
        user.role = 'owner'


@router.post('/{user_id}/approve', response_model=UserResponse)
def approve_user(user_id: int, admin: User = Depends(require_roles('admin')), db: Session = Depends(get_db)) -> User:
    user = db.get(User, user_id)
    if user is None or user.role not in {'user', 'owner'}:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='User account not found')
    user.account_status = 'approved'
    _promote_if_eligible(user, db)
    db.commit()
    db.refresh(user)
    return user


@router.post('/{user_id}/reject', response_model=UserResponse)
def reject_user(user_id: int, admin: User = Depends(require_roles('admin')), db: Session = Depends(get_db)) -> User:
    user = db.get(User, user_id)
    if user is None or user.role not in {'user', 'owner'}:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='User account not found')
    user.account_status = 'rejected'
    if user.role == 'owner':
        user.role = 'user'
    db.commit()
    db.refresh(user)
    return user
