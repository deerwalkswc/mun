from datetime import datetime
from typing import ClassVar
from uuid import UUID

from pydantic import BaseModel, ConfigDict, EmailStr, Field


class GoogleLoginRequest(BaseModel):
    model_config: ClassVar[ConfigDict] = ConfigDict(extra="forbid")
    id_token: str = Field(min_length=1)


class AdminOut(BaseModel):
    model_config: ClassVar[ConfigDict] = ConfigDict(
        from_attributes=True, extra="ignore"
    )
    id: UUID
    email: EmailStr
    name: str | None = None


class LoginResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    expires_in_days: int = 30
    admin: AdminOut


class DelegateDetailsOut(BaseModel):
    model_config: ClassVar[ConfigDict] = ConfigDict(
        from_attributes=True, extra="ignore"
    )
    emergency_contact: str
    grade_level: str
    institution_name: str
    previous_experience: str
    first_committee_id: UUID
    second_committee_id: UUID
    third_committee_id: UUID
    dietary_requirements: str | None = None
    participation_reason: str | None = None
    has_paid: bool


class DelegateOut(BaseModel):
    model_config: ClassVar[ConfigDict] = ConfigDict(
        from_attributes=True, extra="ignore"
    )
    id: UUID
    name: str
    email: EmailStr
    contact: str
    created_at: datetime
    details: DelegateDetailsOut


class DelegateListResponse(BaseModel):
    data: list[DelegateOut]
    count: int
    limit: int
    offset: int


class TogglePaidRequest(BaseModel):
    model_config: ClassVar[ConfigDict] = ConfigDict(extra="forbid")
    has_paid: bool


class TogglePaidResponse(BaseModel):
    id: UUID
    has_paid: bool
    mail_sent: bool


class OnlineAdminOut(BaseModel):
    id: UUID
    email: EmailStr
    name: str | None = None


class OnlinePresenceResponse(BaseModel):
    online: list[OnlineAdminOut]
