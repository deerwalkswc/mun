import logging
import smtplib
from typing import Annotated

from psycopg.errors import ForeignKeyViolation, UniqueViolation

from fastapi import Depends, HTTPException
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.email import send_mail
from app.core.turnstile import TurnstileError, verify_turnstile
from app.modules.admin.models import MailKind, RegistrationMail
from app.modules.registrations.models import DelegateDetail, Registration
from app.modules.registrations.schemas import (
    DelegateDetailsModelResponse,
    PostRegistrationRequest,
    PostRegistrationResponse,
)


Db = Annotated[Session, Depends(get_db)]

logger = logging.getLogger(__name__)


def register(req: PostRegistrationRequest, db: Db):
    try:
        if req.turnstile_token:
            verify_turnstile(req.turnstile_token)
        with db.begin():
            registration = Registration(
                name=req.name,
                email=req.email,
                contact=req.contact,
                type=req.type,
                details=DelegateDetail(
                    emergency_contact=req.details.emergency_contact,
                    grade_level=req.details.grade_level,
                    institution_name=req.details.institution_name,
                    previous_experience=req.details.previous_experience,
                    first_committee_id=req.details.first_committee_id,
                    second_committee_id=req.details.second_committee_id,
                    third_committee_id=req.details.third_committee_id,
                    dietary_requirements=req.details.dietary_requirements,
                    participation_reason=req.details.participation_reason,
                ),
            )
            db.add(registration)
            db.flush()
            registration_response = PostRegistrationResponse(
                id=registration.id,
                name=registration.name,
                email=registration.email,
                contact=registration.contact,
                type=registration.type,
                details=DelegateDetailsModelResponse(
                    emergency_contact=registration.details.emergency_contact,
                    grade_level=registration.details.grade_level,
                    institution_name=registration.details.institution_name,
                    previous_experience=registration.details.previous_experience,
                    first_committee_id=registration.details.first_committee_id,
                    second_committee_id=registration.details.second_committee_id,
                    third_committee_id=registration.details.third_committee_id,
                    dietary_requirements=registration.details.dietary_requirements,
                    participation_reason=registration.details.participation_reason,
                ),
            )
    except TurnstileError:
        raise HTTPException(status_code=400, detail="Could not verify the form")
    except IntegrityError as exc:
        original = exc.orig
        if isinstance(original, ForeignKeyViolation):
            constraint = original.diag.constraint_name
            if constraint in {
                "fk_delegate_details_first_committee_id_committees",
                "fk_delegate_details_second_committee_id_committees",
                "fk_delegate_details_third_committee_id_committees",
            }:
                raise HTTPException(
                    status_code=422, detail="A selected committee does not exist"
                ) from exc
        if (
            isinstance(original, UniqueViolation)
            and original.diag.constraint_name == "uq_registrations_email"
        ):
            raise HTTPException(
                status_code=409, detail="Email is already registered"
            ) from exc
        raise
    try:
        message_id = send_mail(
            to=registration_response.email, name=registration_response.name
        )
        db.add(
            RegistrationMail(
                registration_id=registration_response.id,
                message_id=message_id,
                kind=MailKind.REGISTRATION,
            )
        )
        db.commit()
    except smtplib.SMTPException, OSError:
        logger.exception(
            f"Failed to send registration mail for email: {registration_response.email}"
        )
    return registration_response
