from fastapi import APIRouter, Depends, Query
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..db import get_db
from ..models import Amenity
from ..schemas import AmenityResponse

router = APIRouter(prefix='/api/amenities', tags=['amenities'])


@router.get('', response_model=list[AmenityResponse])
def list_amenities(
    offset: int = Query(default=0, ge=0),
    limit: int = Query(default=100, ge=1, le=100),
    db: Session = Depends(get_db),
) -> list[Amenity]:
    statement = select(Amenity).where(Amenity.is_active.is_(True)).order_by(Amenity.name).offset(offset).limit(limit)
    return list(db.scalars(statement).all())
