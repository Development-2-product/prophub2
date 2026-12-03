from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..db import get_db
from ..dependencies import require_roles
from ..models import Property, PropertyReview, User
from ..schemas import PropertyResponse, PropertyReviewRequest, PropertyReviewResponse

router = APIRouter(prefix='/api/admin/property-reviews', tags=['property reviews'])


@router.get('/pending', response_model=list[PropertyResponse])
def pending_properties(admin: User = Depends(require_roles('admin')), db: Session = Depends(get_db)) -> list[Property]:
    return list(db.scalars(select(Property).where(Property.status == 'pending').order_by(Property.created_at.asc())).all())


def _review(property_id: int, decision: str, payload: PropertyReviewRequest, admin: User, db: Session) -> Property:
    property_record = db.get(Property, property_id)
    if property_record is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Property not found')
    if property_record.status != 'pending':
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail='Only pending properties can be reviewed')
    property_record.status = 'verified' if decision == 'approved' else 'rejected'
    property_record.review_notes = None if decision == 'approved' else payload.notes
    owner = db.get(User, property_record.owner_id)
    if decision == 'approved' and owner is not None and owner.role == 'user' and owner.account_status == 'approved':
        owner.role = 'owner'
    db.add(PropertyReview(property_id=property_id, reviewer_id=admin.id, decision=decision, notes=payload.notes))
    db.commit()
    db.refresh(property_record)
    return property_record


@router.post('/{property_id}/approve', response_model=PropertyResponse)
def approve_property(property_id: int, payload: PropertyReviewRequest, admin: User = Depends(require_roles('admin')), db: Session = Depends(get_db)) -> Property:
    return _review(property_id, 'approved', payload, admin, db)


@router.post('/{property_id}/reject', response_model=PropertyResponse)
def reject_property(property_id: int, payload: PropertyReviewRequest, admin: User = Depends(require_roles('admin')), db: Session = Depends(get_db)) -> Property:
    if not payload.notes or len(payload.notes.strip()) < 5:
        raise HTTPException(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail='A rejection reason of at least 5 characters is required')
    return _review(property_id, 'rejected', payload, admin, db)
