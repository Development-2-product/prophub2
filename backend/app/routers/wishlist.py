from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from ..db import get_db
from ..dependencies import get_current_user
from ..models import Property, User, WishlistItem
from ..schemas import PropertyResponse

router = APIRouter(prefix='/api/wishlist', tags=['wishlist'])


@router.get('/ids', response_model=list[int])
def wishlist_ids(user: User = Depends(get_current_user), db: Session = Depends(get_db)) -> list[int]:
    return list(db.scalars(select(WishlistItem.property_id).where(WishlistItem.user_id == user.id)).all())


@router.get('', response_model=list[PropertyResponse])
def list_wishlist(user: User = Depends(get_current_user), db: Session = Depends(get_db)) -> list[Property]:
    statement = (
        select(Property)
        .join(WishlistItem, WishlistItem.property_id == Property.id)
        .where(WishlistItem.user_id == user.id, Property.status == 'verified')
        .order_by(WishlistItem.created_at.desc())
    )
    return list(db.scalars(statement).all())


@router.post('/{property_id}', response_model=PropertyResponse, status_code=status.HTTP_201_CREATED)
def add_to_wishlist(property_id: int, user: User = Depends(get_current_user), db: Session = Depends(get_db)) -> Property:
    property_record = db.scalar(select(Property).where(Property.id == property_id, Property.status == 'verified'))
    if property_record is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Verified property not found')
    if db.scalar(select(WishlistItem).where(WishlistItem.user_id == user.id, WishlistItem.property_id == property_id)) is None:
        db.add(WishlistItem(user_id=user.id, property_id=property_id))
        try:
            db.commit()
        except IntegrityError:
            db.rollback()
    return property_record


@router.delete('/{property_id}', status_code=status.HTTP_204_NO_CONTENT)
def remove_from_wishlist(property_id: int, user: User = Depends(get_current_user), db: Session = Depends(get_db)) -> None:
    item = db.scalar(select(WishlistItem).where(WishlistItem.user_id == user.id, WishlistItem.property_id == property_id))
    if item is not None:
        db.delete(item)
        db.commit()
