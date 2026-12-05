from typing import Annotated

from fastapi import APIRouter, Depends, Request, Response, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.limiter import limiter
from app.modules.registrations.schemas import (
    PostRegistrationRequest,
    PostRegistrationResponse,
)
import app.modules.registrations.service as service

router = APIRouter(prefix="/registrations", tags=["registrations"])

Db = Annotated[Session, Depends(get_db)]


@router.post("/", status_code=status.HTTP_201_CREATED)
@limiter.limit("5/minute")
@limiter.limit("20/hour")
def register(
        request: Request, response: Response, req: PostRegistrationRequest, db: Db
) -> PostRegistrationResponse:
    return service.register(req, db)
