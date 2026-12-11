from typing import ClassVar
from uuid import UUID

from pydantic import BaseModel, ConfigDict, EmailStr, Field, model_validator

from app.modules.registrations.models import RegistrationType


class DelegateDetailsModel(BaseModel):
    model_config: ClassVar[ConfigDict] = ConfigDict(extra="forbid")
    emergency_contact: str = Field(min_length=10, max_length=10)
    grade_level: str = Field(max_length=100)
    institution_name: str = Field(max_length=100)
    previous_experience: str = Field(max_length=500)
    first_committee_id: UUID
    second_committee_id: UUID
    third_committee_id: UUID
    dietary_requirements: str | None = Field(default=None, max_length=500)
    participation_reason: str | None = Field(default=None, max_length=500)

    @model_validator(mode="after")
    def committees_must_differ(self):
        chosen = [
            c
            for c in (
                self.first_committee_id,
                self.second_committee_id,
                self.third_committee_id,
            )
        ]
        if len(chosen) != len(set(chosen)):
            raise ValueError("Committee preferences must be different")
        return self


class PostRegistrationRequest(BaseModel):
    model_config: ClassVar[ConfigDict] = ConfigDict(extra="forbid")
    name: str = Field(max_length=100)
    email: EmailStr = Field(max_length=100)
    contact: str = Field(max_length=100)
    type: RegistrationType
    turnstile_token: str | None = None
    details: DelegateDetailsModel


class DelegateDetailsModelResponse(BaseModel):
    model_config: ClassVar[ConfigDict] = ConfigDict(
        extra="ignore", from_attributes=True
    )
    emergency_contact: str = Field(min_length=10, max_length=10)
    grade_level: str = Field(max_length=100)
    institution_name: str = Field(max_length=100)
    previous_experience: str = Field(max_length=500)
    first_committee_id: UUID
    second_committee_id: UUID
    third_committee_id: UUID
    dietary_requirements: str | None = Field(default=None, max_length=500)
    participation_reason: str | None = Field(default=None, max_length=500)


class PostRegistrationResponse(BaseModel):
    model_config: ClassVar[ConfigDict] = ConfigDict(
        from_attributes=True, extra="ignore"
    )
    id: UUID
    name: str = Field(max_length=100)
    email: EmailStr = Field(max_length=100)
    contact: str = Field(max_length=100)
    type: RegistrationType
    details: DelegateDetailsModelResponse
