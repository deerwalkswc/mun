from uuid import UUID

from sqlalchemy import ForeignKey, Uuid, text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.database import Base, TimestampMixin


class Committee(TimestampMixin, Base):
    __tablename__ = "committees"
    id: Mapped[UUID] = mapped_column(
        Uuid, primary_key=True, server_default=text("gen_random_uuid()")
    )
    name: Mapped[str] = mapped_column(nullable=False)
    code: Mapped[str] = mapped_column(nullable=False)
    agenda: Mapped[str | None] = mapped_column(nullable=True)
    positions: Mapped[list["Position"]] = relationship(
        secondary="committee_positions", back_populates="committees"
    )


class Position(TimestampMixin, Base):
    __tablename__ = "positions"
    id: Mapped[UUID] = mapped_column(
        Uuid, primary_key=True, server_default=text("gen_random_uuid()")
    )
    name: Mapped[str] = mapped_column(nullable=False)
    committees: Mapped[list["Committee"]] = relationship(
        secondary="committee_positions", back_populates="positions"
    )


class CommitteePosition(Base):
    __tablename__ = "committee_positions"

    committee_id: Mapped[UUID] = mapped_column(
        ForeignKey("committees.id", ondelete="CASCADE"), primary_key=True
    )
    position_id: Mapped[UUID] = mapped_column(
        ForeignKey("positions.id", ondelete="CASCADE"), primary_key=True
    )
