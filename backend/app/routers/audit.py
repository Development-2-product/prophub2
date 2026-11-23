from fastapi import APIRouter, Depends, Query
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..db import get_db
from ..dependencies import require_roles
from ..models import AuditLog, User

router = APIRouter(prefix='/api/admin/audit-logs', tags=['audit logs'])


@router.get('')
def list_audit_logs(
    admin: User = Depends(require_roles('admin')),
    db: Session = Depends(get_db),
    offset: int = Query(default=0, ge=0),
    limit: int = Query(default=100, ge=1, le=500),
) -> list[dict]:
    rows = db.scalars(
        select(AuditLog).order_by(AuditLog.created_at.desc()).offset(offset).limit(limit)
    ).all()
    return [
        {
            'id': row.id,
            'actor_user_id': row.actor_user_id,
            'action': row.action,
            'path': row.path,
            'status_code': row.status_code,
            'ip_address': row.ip_address,
            'user_agent': row.user_agent,
            'metadata': row.details,
            'created_at': row.created_at,
        }
        for row in rows
    ]
