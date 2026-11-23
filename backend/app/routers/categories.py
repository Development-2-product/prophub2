from fastapi import APIRouter, Depends, Query
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..db import get_db
from ..models import PropertyCategory
from ..schemas import PropertyCategoryResponse

router = APIRouter(prefix='/api/property-categories', tags=['property categories'])


@router.get('', response_model=list[PropertyCategoryResponse])
def list_categories(
    offset: int = Query(default=0, ge=0),
    limit: int = Query(default=50, ge=1, le=100),
    db: Session = Depends(get_db),
) -> list[PropertyCategory]:
    statement = select(PropertyCategory).where(PropertyCategory.is_active.is_(True)).order_by(PropertyCategory.name).offset(offset).limit(limit)
    return list(db.scalars(statement).all())
