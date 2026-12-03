from typing import Annotated

from fastapi import Depends
from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.core.database import get_db
from app.modules.registrations.models import DelegateDetail, Registration
from app.modules.registrations.schemas import DelegateDetailsModelResponse, PostRegistrationRequest, PostRegistrationResponse


Db = Annotated[Session, Depends(get_db)]

def register(req: PostRegistrationRequest, db: Db):
    with db.begin():
        registration = Registration(
                name=req.name,
                email=req.email,
                contact=req.contact,
                type=req.type,
                details=DelegateDetail(
                    emergency_contact = req.details.emergency_contact,
                    grade_level = req.details.grade_level,
                    institution_name = req.details.institution_name,
                    previous_experience = req.details.previous_experience,
                    first_committee_id = req.details.first_committee_id,
                    second_committee_id = req.details.second_committee_id,
                    third_committee_id = req.details.third_committee_id,
                    dietary_requirements = req.details.dietary_requirements,
                    participation_reason = req.details.participation_reason,

                    )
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
                    emergency_contact = registration.details.emergency_contact,
                    grade_level = registration.details.grade_level,
                    institution_name = registration.details.institution_name,
                    previous_experience = registration.details.previous_experience,
                    first_committee_id = registration.details.first_committee_id,
                    second_committee_id = registration.details.second_committee_id,
                    third_committee_id = registration.details.third_committee_id,
                    dietary_requirements = registration.details.dietary_requirements,
                    participation_reason = registration.details.participation_reason,

                    )
                )

    return registration_response
