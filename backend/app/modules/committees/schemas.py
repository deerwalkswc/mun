from uuid import UUID

from pydantic import BaseModel, ConfigDict


class PositionModel(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: UUID
    name: str


class CommitteeModel(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: UUID
    name: str
    agenda: str
    positions: list[PositionModel]


class GetCommitteesResponse(BaseModel):
    data: list[CommitteeModel]
