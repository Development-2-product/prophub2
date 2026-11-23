from fastapi import APIRouter, Depends, Query
from sqlalchemy import select
from sqlalchemy.orm import Session

from ..db import get_db
from ..models import City, State
from ..schemas import LocationResponse

router = APIRouter(prefix='/api/locations', tags=['locations'])
states_router = APIRouter(prefix='/api/states', tags=['states'])
cities_router = APIRouter(prefix='/api/cities', tags=['cities'])


def _location_row(state: State, city: City) -> dict:
    return {'id': city.id, 'state_name': state.name, 'state_code': state.code, 'city_name': city.name, 'locality_name': None, 'slug': city.slug, 'is_active': city.is_active and state.is_active}


@router.get('', response_model=list[LocationResponse])
def list_locations(state: str | None = Query(default=None, min_length=2), limit: int = Query(default=100, ge=1, le=500), db: Session = Depends(get_db)) -> list[dict]:
    statement = select(State, City).join(City, City.state_id == State.id).where(State.is_active.is_(True), City.is_active.is_(True))
    if state:
        statement = statement.where(State.name == state)
    rows = db.execute(statement.order_by(State.name, City.name).limit(limit)).all()
    return [_location_row(state_row, city) for state_row, city in rows]


@states_router.get('', response_model=list[dict])
def list_states(db: Session = Depends(get_db)) -> list[dict]:
    return list(db.execute(select(State.id, State.name, State.code).where(State.is_active.is_(True)).order_by(State.name)).mappings().all())


@cities_router.get('', response_model=list[dict])
def list_cities(state_id: int = Query(..., ge=1), db: Session = Depends(get_db)) -> list[dict]:
    return list(db.execute(select(City.id, City.state_id, City.name, City.slug).where(City.state_id == state_id, City.is_active.is_(True)).order_by(City.name)).mappings().all())
