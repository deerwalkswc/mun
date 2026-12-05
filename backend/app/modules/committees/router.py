from typing import Annotated

from fastapi import APIRouter, Depends, Response
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.modules.committees.schemas import CommitteeModel, GetCommitteesResponse
import app.modules.committees.service as service

router = APIRouter(prefix="/committees", tags=["committees"])

Db = Annotated[Session, Depends(get_db)]


@router.get("/")
def get_committees(response: Response, db: Db) -> GetCommitteesResponse:
    response.headers["Cache-Control"] = "public, max-age=3600"
    return GetCommitteesResponse(
        data=[
            CommitteeModel.model_validate(committee)
            for committee in service.get_committees(db)
        ]
    )
