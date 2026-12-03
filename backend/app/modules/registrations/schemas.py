from uuid import UUID

from pydantic import BaseModel, ConfigDict, EmailStr, Field

from app.modules.registrations.models import RegistrationType


class DelegateDetailsModel(BaseModel):
    model_config = ConfigDict(extra="forbid")
    emergency_contact: str = Field(min_length=10, max_length=10)
    grade_level: str
    institution_name: str
    previous_experience: str
    first_committee_id: UUID
    second_committee_id: UUID
    third_committee_id: UUID
    dietary_requirements: str | None = None
    participation_reason: str | None = None


class PostRegistrationRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")
    name: str
    email: EmailStr
    contact: str
    type: RegistrationType
    details: DelegateDetailsModel


class DelegateDetailsModelResponse(BaseModel):
    model_config = ConfigDict(extra="ignore", from_attributes=True)
    emergency_contact: str = Field(min_length=10, max_length=10)
    grade_level: str
    institution_name: str
    previous_experience: str
    first_committee_id: UUID
    second_committee_id: UUID
    third_committee_id: UUID
    dietary_requirements: str | None = None
    participation_reason: str | None = None


class PostRegistrationResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True, extra="ignore")
    id: UUID
    name: str
    email: EmailStr
    contact: str
    type: RegistrationType
    details: DelegateDetailsModelResponse
