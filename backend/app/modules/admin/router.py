from datetime import datetime
from typing import Annotated
from uuid import UUID

from fastapi import APIRouter, Depends, Query, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.modules.admin.models import Admin
from app.modules.admin.presence import presence_store
from app.modules.admin.schema import (
    DelegateListResponse,
    DelegateOut,
    GoogleLoginRequest,
    LoginResponse,
    OnlineAdminOut,
    OnlinePresenceResponse,
    TogglePaidRequest,
    TogglePaidResponse,
)
import app.modules.admin.services as services
from app.modules.admin.token import get_current_admin

router = APIRouter(prefix="/admin", tags=["admin"])

Db = Annotated[Session, Depends(get_db)]
CurrentAdmin = Annotated[Admin, Depends(get_current_admin)]


@router.post("/auth/login", response_model=LoginResponse)
def login(req: GoogleLoginRequest, db: Db) -> LoginResponse:
    return services.login(db, req.id_token)


@router.post("/presence/heartbeat", response_model=OnlinePresenceResponse)
def presence_heartbeat(admin: CurrentAdmin) -> OnlinePresenceResponse:
    online = presence_store.heartbeat(
        admin_id=admin.id,
        email=admin.email,
        name=admin.name,
    )
    return OnlinePresenceResponse(
        online=[
            OnlineAdminOut(id=entry.id, email=entry.email, name=entry.name)
            for entry in online
        ],
    )


@router.post("/presence/leave", status_code=status.HTTP_204_NO_CONTENT)
def presence_leave(admin: CurrentAdmin) -> None:
    presence_store.leave(admin.id)


@router.get("/delegates", response_model=DelegateListResponse)
def list_delegates(
    db: Db,
    _admin: CurrentAdmin,
    has_paid: bool | None = Query(default=None),
    dietary_requirements: str | None = Query(default=None),
    committee_id: UUID | None = Query(default=None),
    committee_preference: int | None = Query(
        default=None,
        ge=1,
        le=3,
        description="Limit committee_id match to 1st, 2nd, or 3rd choice only",
    ),
    q: str | None = Query(default=None),
    institution_name: str | None = Query(default=None),
    grade_level: str | None = Query(default=None),
    created_from: datetime | None = Query(default=None),
    created_to: datetime | None = Query(default=None),
    limit: int = Query(default=50, ge=1, le=100),
    offset: int = Query(default=0, ge=0),
) -> DelegateListResponse:
    return services.list_delegates(
        db,
        has_paid=has_paid,
        dietary_requirements=dietary_requirements,
        committee_id=committee_id,
        committee_preference=committee_preference,
        q=q,
        institution_name=institution_name,
        grade_level=grade_level,
        created_from=created_from,
        created_to=created_to,
        limit=limit,
        offset=offset,
    )


@router.get("/delegates/{registration_id}", response_model=DelegateOut)
def get_delegate(
    registration_id: UUID,
    db: Db,
    _admin: CurrentAdmin,
) -> DelegateOut:
    return services.get_delegate(db, registration_id)


@router.patch(
    "/delegates/{registration_id}/paid",
    response_model=TogglePaidResponse,
    status_code=status.HTTP_200_OK,
)
def toggle_paid(
    registration_id: UUID,
    req: TogglePaidRequest,
    db: Db,
    _admin: CurrentAdmin,
) -> TogglePaidResponse:
    return services.set_paid_status(db, registration_id, req.has_paid)
