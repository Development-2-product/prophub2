from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..db import get_db
from ..dependencies import require_roles
from ..models import EmployeePropertyOwner, Property, User
from ..schemas import EmployeePropertyOwnerRequest, EmployeePropertyOwnerResponse

employee_router = APIRouter(prefix='/api/my/employee-property-owners', tags=['employee property owners'])
admin_router = APIRouter(prefix='/api/admin/employee-property-owners', tags=['admin employee property owners'])


@employee_router.get('', response_model=list[EmployeePropertyOwnerResponse])
def list_employee_property_owners(employee: User = Depends(require_roles('employee')), db: Session = Depends(get_db)) -> list[EmployeePropertyOwner]:
    statement = select(EmployeePropertyOwner).join(Property).where(Property.owner_id == employee.id).order_by(EmployeePropertyOwner.updated_at.desc())
    return list(db.scalars(statement).all())


@employee_router.put('/{property_id}', response_model=EmployeePropertyOwnerResponse)
def save_employee_property_owner(property_id: int, payload: EmployeePropertyOwnerRequest, employee: User = Depends(require_roles('employee')), db: Session = Depends(get_db)) -> EmployeePropertyOwner:
    property_record = db.scalar(select(Property).where(Property.id == property_id, Property.owner_id == employee.id))
    if property_record is None:
        raise HTTPException(status_code=404, detail='Property not found')
    record = db.get(EmployeePropertyOwner, property_id)
    if record is None:
        record = EmployeePropertyOwner(property_id=property_id, **payload.model_dump())
        db.add(record)
    else:
        for field, value in payload.model_dump().items():
            setattr(record, field, value)
    db.commit()
    db.refresh(record)
    return record


@admin_router.get('/{property_id}', response_model=EmployeePropertyOwnerResponse)
def get_employee_property_owner(property_id: int, admin: User = Depends(require_roles('admin')), db: Session = Depends(get_db)) -> EmployeePropertyOwner:
    record = db.scalar(select(EmployeePropertyOwner).join(Property).join(User, User.id == Property.owner_id).where(
        EmployeePropertyOwner.property_id == property_id,
        User.role == 'employee',
    ))
    if record is None:
        raise HTTPException(status_code=404, detail='Employee listing owner details not found')
    return record
