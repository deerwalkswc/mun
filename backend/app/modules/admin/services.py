import logging
from datetime import datetime
from uuid import UUID

from fastapi import HTTPException, status
from sqlalchemy import and_, func, or_, select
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
    committee_preference: int | None = None,
    q: str | None = None,
    institution_name: str | None = None,
    grade_level: str | None = None,
    created_from: datetime | None = None,
    created_to: datetime | None = None,
    limit: int = 50,
    offset: int = 0,
) -> DelegateListResponse:
    filters = []
    if has_paid is not None:
        filters.append(DelegateDetail.has_paid.is_(has_paid))
    if dietary_requirements is not None:
        filters.append(DelegateDetail.dietary_requirements == dietary_requirements)
    if committee_id is not None:
        preference_columns = {
            1: DelegateDetail.first_committee_id,
            2: DelegateDetail.second_committee_id,
            3: DelegateDetail.third_committee_id,
        }
        if committee_preference in preference_columns:
            filters.append(preference_columns[committee_preference] == committee_id)
        else:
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

    where_clause = and_(*filters) if filters else None

    count_stmt = (
        select(func.count()).select_from(Registration).join(Registration.details)
    )
    if where_clause is not None:
        count_stmt = count_stmt.where(where_clause)
    count = db.scalar(count_stmt) or 0

    stmt = (
        select(Registration)
        .join(Registration.details)
        .options(selectinload(Registration.details))
        .order_by(Registration.created_at.desc())
        .offset(offset)
        .limit(limit)
    )
    if where_clause is not None:
        stmt = stmt.where(where_clause)

    rows = db.scalars(stmt).unique().all()
    data = [DelegateOut.model_validate(row) for row in rows]
    return DelegateListResponse(
        data=data,
        count=count,
        limit=limit,
        offset=offset,
    )


def get_delegate(db: Session, registration_id: UUID) -> DelegateOut:
    registration = db.scalar(
        select(Registration)
        .where(Registration.id == registration_id)
        .options(selectinload(Registration.details))
    )
    if registration is None or registration.details is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Delegate not found",
        )
    return DelegateOut.model_validate(registration)


def set_paid_status(
    db: Session,
    registration_id: UUID,
    has_paid: bool,
) -> TogglePaidResponse:
    # Auth already opens a transaction on the shared session, so commit
    # explicitly instead of calling db.begin() again.
    registration = db.scalar(
        select(Registration)
        .where(Registration.id == registration_id)
        .options(selectinload(Registration.details))
    )
    if registration is None or registration.details is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Delegate not found",
        )

    was_paid = registration.details.has_paid
    registration.details.has_paid = has_paid
    recipient_email = registration.email
    recipient_name = registration.name
    db.commit()

    mail_sent = False
    if has_paid and not was_paid:
        # Never let confirmation-mail failures fail the paid toggle.
        # SMTP also must not run inside an open DB transaction.
        try:
            mail_sent = _send_payment_confirmation(
                db,
                registration_id=registration_id,
                email=recipient_email,
                name=recipient_name,
            )
        except Exception:
            logger.exception(
                "Failed to send payment confirmation for email: %s",
                recipient_email,
            )

    return TogglePaidResponse(
        id=registration_id,
        has_paid=has_paid,
        mail_sent=mail_sent,
    )


def _send_payment_confirmation(
    db: Session,
    *,
    registration_id: UUID,
    email: str,
    name: str,
) -> bool:
    original = db.scalar(
        select(RegistrationMail)
        .where(
            RegistrationMail.registration_id == registration_id,
            RegistrationMail.kind == MailKind.REGISTRATION,
        )
        .order_by(RegistrationMail.created_at.asc())
    )
    in_reply_to = original.message_id if original else None

    try:
        message_id = send_payment_confirmation_mail(
            to=email,
            name=name,
            in_reply_to=in_reply_to,
        )
    except Exception:
        logger.exception(
            "Failed to send payment confirmation for email: %s",
            email,
        )
        return False

    db.add(
        RegistrationMail(
            registration_id=registration_id,
            message_id=message_id,
            kind=MailKind.PAYMENT_CONFIRMATION,
        )
    )
    db.commit()
    return True
