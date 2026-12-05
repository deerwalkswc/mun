from typing import Annotated

from fastapi import Depends
from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.core.database import get_db
from app.main import limiter
from app.modules.committees.models import Committee


Db = Annotated[Session, Depends(get_db)]


@limiter.limit()
def get_committees(db: Db):
    statement = select(Committee).options(selectinload(Committee.positions))
    return db.scalars(statement).all()
