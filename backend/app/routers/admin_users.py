from typing import Literal

from fastapi import APIRouter, Depends, Query
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..db import get_db
from ..dependencies import require_roles
from ..models import User
from ..schemas import UserResponse

router = APIRouter(prefix='/api/admin/users', tags=['admin users'])


@router.get('', response_model=list[UserResponse])
def list_admin_users(role: Literal['user', 'owner'] = Query('user'), admin: User = Depends(require_roles('admin')), db: Session = Depends(get_db)) -> list[User]:
    return list(db.scalars(select(User).where(User.role == role).order_by(User.created_at.desc())).all())
