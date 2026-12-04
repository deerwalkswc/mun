from typing import Annotated

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.modules.registrations.schemas import (
    PostRegistrationRequest,
    PostRegistrationResponse,
)
import app.modules.registrations.service as service

router = APIRouter(prefix="/registrations", tags=["registrations"])

Db = Annotated[Session, Depends(get_db)]


@router.post("/", status_code=status.HTTP_201_CREATED)
def register(req: PostRegistrationRequest, db: Db) -> PostRegistrationResponse:
    return service.register(req, db)
