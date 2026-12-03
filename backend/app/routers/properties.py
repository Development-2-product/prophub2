import shutil
import uuid
from pathlib import Path

from fastapi import APIRouter, Depends, File, Form, HTTPException, Query, UploadFile, status
from sqlalchemy import delete, select
from sqlalchemy.orm import Session

from ..db import get_db
from ..config import settings
from ..dependencies import get_current_user, require_roles
from ..models import ListingPurchase, Property, PropertyReview, User, WishlistItem
from ..schemas import PropertyCreateRequest, PropertyDraftRequest, PropertyDraftUpdateRequest, PropertyResponse

router = APIRouter(prefix='/api/admin/properties', tags=['admin properties'])
public_router = APIRouter(prefix='/api/properties', tags=['public properties'])
owner_router = APIRouter(prefix='/api/my/properties', tags=['my properties'])
IMAGE_TYPES = {'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp'}
VIDEO_TYPES = {'video/mp4': '.mp4', 'video/webm': '.webm', 'video/quicktime': '.mov'}
MAX_IMAGE_SIZE = 10 * 1024 * 1024
MAX_VIDEO_SIZE = 100 * 1024 * 1024


def _property_or_404(property_id: int, admin: User, db: Session) -> Property:
    property_record = db.get(Property, property_id)
    if property_record is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Property not found')
    return property_record


def _delete_property_dependencies(property_id: int, db: Session) -> None:
    """Remove rows that reference a property before deleting the property itself."""
    db.execute(delete(PropertyReview).where(PropertyReview.property_id == property_id))
    db.execute(delete(WishlistItem).where(WishlistItem.property_id == property_id))


async def _save_upload(upload: UploadFile, destination: Path, allowed_types: dict[str, str], max_size: int) -> str:
    extension = allowed_types.get(upload.content_type or '')
    if extension is None:
        raise HTTPException(status_code=status.HTTP_415_UNSUPPORTED_MEDIA_TYPE, detail=f'Unsupported file type: {upload.filename}')
    content = await upload.read(max_size + 1)
    if len(content) > max_size:
        raise HTTPException(status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE, detail=f'File exceeds the {max_size // (1024 * 1024)} MB limit')
    filename = f'{uuid.uuid4().hex}{extension}'
    destination.mkdir(parents=True, exist_ok=True)
    (destination / filename).write_bytes(content)
    return f'/uploads/properties/{destination.name}/{filename}'


@router.post('', response_model=PropertyResponse, status_code=status.HTTP_201_CREATED)
def create_admin_property(
    payload: PropertyCreateRequest,
    admin: User = Depends(require_roles('admin')),
    db: Session = Depends(get_db),
) -> Property:
    property_record = Property(**payload.model_dump(), owner_id=admin.id, status='verified')
    db.add(property_record)
    db.commit()
    db.refresh(property_record)
    return property_record


@router.post('/draft', response_model=PropertyResponse, status_code=status.HTTP_201_CREATED)
def create_property_draft(
    payload: PropertyDraftRequest,
    admin: User = Depends(require_roles('admin')),
    db: Session = Depends(get_db),
) -> Property:
    # The database keeps its required columns non-null; these temporary values are private
    # because the draft remains pending until the final publish request.
    property_record = Property(
        **payload.model_dump(), owner_id=admin.id, price=1, currency='INR',
        location='Pending location', city='Pending', country='Pending', area=1, furnished='No',
        amenities=[], images=[], status='pending',
    )
    db.add(property_record)
    db.commit()
    db.refresh(property_record)
    return property_record


@router.get('', response_model=list[PropertyResponse])
def list_admin_properties(
    admin: User = Depends(require_roles('admin')),
    db: Session = Depends(get_db),
) -> list[Property]:
    return list(db.query(Property).order_by(Property.created_at.desc()).all())


@owner_router.post('', response_model=PropertyResponse, status_code=status.HTTP_201_CREATED)
def create_user_property(payload: PropertyCreateRequest, user: User = Depends(require_roles('user', 'owner', 'employee')), db: Session = Depends(get_db)) -> Property:
    if user.role == 'employee':
        property_record = Property(**payload.model_dump(), owner_id=user.id, status='verified')
    else:
        credit = db.scalar(select(ListingPurchase).where(ListingPurchase.user_id == user.id, ListingPurchase.status == 'paid', ListingPurchase.remaining_slots > 0).order_by(ListingPurchase.created_at.asc()).with_for_update())
        if credit is None:
            raise HTTPException(status_code=status.HTTP_402_PAYMENT_REQUIRED, detail='Purchase a listing plan before submitting a property')
        credit.remaining_slots -= 1
        property_record = Property(**payload.model_dump(), owner_id=user.id, status='pending')
    db.add(property_record)
    db.commit()
    db.refresh(property_record)
    return property_record


@owner_router.get('', response_model=list[PropertyResponse])
def list_my_properties(user: User = Depends(require_roles('user', 'owner', 'employee')), db: Session = Depends(get_db)) -> list[Property]:
    statement = select(Property).where(Property.owner_id == user.id)
    return list(db.scalars(statement.order_by(Property.created_at.desc())).all())


@owner_router.put('/{property_id}', response_model=PropertyResponse)
def update_my_property(property_id: int, payload: PropertyCreateRequest, user: User = Depends(require_roles('user', 'employee', 'owner')), db: Session = Depends(get_db)) -> Property:
    property_record = db.scalar(select(Property).where(Property.id == property_id, Property.owner_id == user.id))
    if property_record is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Property not found')
    for key, value in payload.model_dump().items():
        setattr(property_record, key, value)
    property_record.status = 'verified' if user.role == 'employee' else 'pending'
    property_record.review_notes = None
    db.commit()
    db.refresh(property_record)
    return property_record


@owner_router.delete('/{property_id}', status_code=status.HTTP_204_NO_CONTENT)
def delete_my_property(property_id: int, user: User = Depends(require_roles('user', 'employee', 'owner')), db: Session = Depends(get_db)) -> None:
    property_record = db.scalar(select(Property).where(Property.id == property_id, Property.owner_id == user.id))
    if property_record is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Property not found')
    _delete_property_dependencies(property_id, db)
    db.delete(property_record)
    db.commit()


@owner_router.post('/{property_id}/media', response_model=PropertyResponse)
async def upload_my_property_media(
    property_id: int,
    user: User = Depends(require_roles('user', 'employee', 'owner')),
    db: Session = Depends(get_db),
    images: list[UploadFile] = File(default=[]),
    video: UploadFile | None = File(default=None),
    map_location: str | None = Form(default=None),
) -> Property:
    property_record = db.scalar(select(Property).where(Property.id == property_id, Property.owner_id == user.id))
    if property_record is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Property not found')
    media_dir = settings.upload_dir / 'properties' / str(property_id)
    if images:
        image_paths = [await _save_upload(image, media_dir, IMAGE_TYPES, MAX_IMAGE_SIZE) for image in images]
        property_record.images = [*property_record.images, *image_paths]
    if video is not None:
        if property_record.video_path:
            old_video_path = media_dir / Path(property_record.video_path).name
            if old_video_path.exists(): old_video_path.unlink()
        property_record.video_path = await _save_upload(video, media_dir, VIDEO_TYPES, MAX_VIDEO_SIZE)
    if map_location is not None:
        property_record.map_location = map_location.strip() or None
    db.commit()
    db.refresh(property_record)
    return property_record


@router.put('/{property_id}', response_model=PropertyResponse)
def update_admin_property(property_id: int, payload: PropertyCreateRequest, publish: bool = Query(default=True), admin: User = Depends(require_roles('admin')), db: Session = Depends(get_db)) -> Property:
    property_record = _property_or_404(property_id, admin, db)
    for key, value in payload.model_dump().items():
        setattr(property_record, key, value)
    if publish:
        property_record.status = 'verified'
    db.commit()
    db.refresh(property_record)
    return property_record


@router.patch('/{property_id}/draft', response_model=PropertyResponse)
def update_property_draft(property_id: int, payload: PropertyDraftUpdateRequest, admin: User = Depends(require_roles('admin')), db: Session = Depends(get_db)) -> Property:
    property_record = _property_or_404(property_id, admin, db)
    for key, value in payload.model_dump(exclude_unset=True).items():
        setattr(property_record, key, value)
    property_record.status = 'pending'
    db.commit()
    db.refresh(property_record)
    return property_record


@router.patch('/{property_id}/partial', response_model=PropertyResponse)
def update_property_partial(property_id: int, payload: PropertyDraftUpdateRequest, admin: User = Depends(require_roles('admin')), db: Session = Depends(get_db)) -> Property:
    property_record = _property_or_404(property_id, admin, db)
    for key, value in payload.model_dump(exclude_unset=True).items():
        setattr(property_record, key, value)
    db.commit()
    db.refresh(property_record)
    return property_record


@router.post('/{property_id}/publish', response_model=PropertyResponse)
def publish_admin_property(property_id: int, admin: User = Depends(require_roles('admin')), db: Session = Depends(get_db)) -> Property:
    property_record = _property_or_404(property_id, admin, db)
    property_record.status = 'verified'
    db.commit()
    db.refresh(property_record)
    return property_record


@router.delete('/{property_id}', status_code=status.HTTP_204_NO_CONTENT)
def delete_admin_property(property_id: int, admin: User = Depends(require_roles('admin')), db: Session = Depends(get_db)) -> None:
    property_record = _property_or_404(property_id, admin, db)
    media_dir = settings.upload_dir / 'properties' / str(property_id)
    if media_dir.exists():
        shutil.rmtree(media_dir)
    _delete_property_dependencies(property_id, db)
    db.delete(property_record)
    db.commit()


@router.post('/{property_id}/media', response_model=PropertyResponse)
async def upload_property_media(
    property_id: int,
    admin: User = Depends(require_roles('admin')),
    db: Session = Depends(get_db),
    images: list[UploadFile] = File(default=[]),
    video: UploadFile | None = File(default=None),
    map_location: str | None = Form(default=None),
) -> Property:
    property_record = _property_or_404(property_id, admin, db)
    media_dir = settings.upload_dir / 'properties' / str(property_id)
    if images:
        image_paths = [await _save_upload(image, media_dir, IMAGE_TYPES, MAX_IMAGE_SIZE) for image in images]
        property_record.images = [*property_record.images, *image_paths]
    if video is not None:
        if property_record.video_path:
            old_video_path = media_dir / Path(property_record.video_path).name
            if old_video_path.exists(): old_video_path.unlink()
        property_record.video_path = await _save_upload(video, media_dir, VIDEO_TYPES, MAX_VIDEO_SIZE)
    if map_location is not None:
        property_record.map_location = map_location.strip() or None
    db.commit()
    db.refresh(property_record)
    return property_record


@public_router.get('', response_model=list[PropertyResponse])
def list_public_properties(
    offset: int = Query(default=0, ge=0),
    limit: int = Query(default=24, ge=1, le=100),
    db: Session = Depends(get_db),
) -> list[Property]:
    # Paginated responses keep each request small and support lazy/infinite loading at the UI edge.
    statement = select(Property).where(Property.status == 'verified').order_by(Property.created_at.desc()).offset(offset).limit(limit)
    return list(db.scalars(statement).all())


@public_router.get('/{property_id}', response_model=PropertyResponse)
def get_public_property(property_id: int, db: Session = Depends(get_db)) -> Property:
    property_record = db.scalar(select(Property).where(Property.id == property_id, Property.status == 'verified'))
    if property_record is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail='Property not found')
    return property_record
