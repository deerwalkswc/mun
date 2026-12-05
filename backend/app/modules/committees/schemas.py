from typing import ClassVar
from uuid import UUID

from pydantic import BaseModel, ConfigDict


class PositionModel(BaseModel):
    model_config: ClassVar[ConfigDict] = ConfigDict(from_attributes=True)
    id: UUID
    name: str


class CommitteeModel(BaseModel):
    model_config: ClassVar[ConfigDict] = ConfigDict(from_attributes=True)
    id: UUID
    name: str
    code: str
    agenda: str | None
    positions: list[PositionModel]


class GetCommitteesResponse(BaseModel):
    data: list[CommitteeModel]
