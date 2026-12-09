import logging
import smtplib
from datetime import datetime
from uuid import UUID

from fastapi import HTTPException, status
from sqlalchemy import and_, or_, select
from sqlalchemy.orm import Session, selectinload

from app.core.email import send_payment_confirmation_mail
from app.modules.admin.auth import GoogleAuthError, login_with_google
from app.modules.admin.models import MailKind, RegistrationMail
from app.modules.admin.schema import (
    AdminOut,
    DelegateListResponse,
    DelegateOut,
    LoginResponse,
    TogglePaidResponse,
)
from app.modules.registrations.models import DelegateDetail, Registration

logger = logging.getLogger(__name__)


def login(db: Session, id_token: str) -> LoginResponse:
    try:
        with db.begin():
            admin, access_token = login_with_google(db, id_token)
            return LoginResponse(
                access_token=access_token,
                admin=AdminOut.model_validate(admin),
            )
    except GoogleAuthError as exc:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail=str(exc),
        ) from exc


def list_delegates(
    db: Session,
    *,
    has_paid: bool | None = None,
    dietary_requirements: str | None = None,
    committee_id: UUID | None = None,
    q: str | None = None,
    institution_name: str | None = None,
    grade_level: str | None = None,
    created_from: datetime | None = None,
    created_to: datetime | None = None,
) -> DelegateListResponse:
    stmt = (
        select(Registration)
        .join(Registration.details)
        .options(selectinload(Registration.details))
        .order_by(Registration.created_at.desc())
    )

    filters = []
    if has_paid is not None:
        filters.append(DelegateDetail.has_paid.is_(has_paid))
    if dietary_requirements is not None:
        filters.append(
            DelegateDetail.dietary_requirements == dietary_requirements
        )
    if committee_id is not None:
        filters.append(
            or_(
                DelegateDetail.first_committee_id == committee_id,
                DelegateDetail.second_committee_id == committee_id,
                DelegateDetail.third_committee_id == committee_id,
            )
        )
    if q:
        pattern = f"%{q.strip()}%"
        filters.append(
            or_(
                Registration.name.ilike(pattern),
                Registration.email.ilike(pattern),
            )
        )
    if institution_name:
        filters.append(
            DelegateDetail.institution_name.ilike(f"%{institution_name.strip()}%")
        )
    if grade_level is not None:
        filters.append(DelegateDetail.grade_level == grade_level)
    if created_from is not None:
        filters.append(Registration.created_at >= created_from)
    if created_to is not None:
        filters.append(Registration.created_at <= created_to)

    if filters:
        stmt = stmt.where(and_(*filters))

    rows = db.scalars(stmt).unique().all()
    data = [DelegateOut.model_validate(row) for row in rows]
    return DelegateListResponse(data=data, count=len(data))
