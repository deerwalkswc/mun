from enum import Enum
from uuid import UUID

from sqlalchemy import (
    Boolean,
    CheckConstraint,
    Enum as SQLAlchemyEnum,
    ForeignKey,
    Text,
    UniqueConstraint,
    Uuid,
    text,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship, validates

from app.core.database import Base, TimestampMixin


class RegistrationType(str, Enum):
    DELEGATE = "DELEGATE"


class DelegateDetail(TimestampMixin, Base):
    __tablename__ = "delegate_details"
    __table_args__ = (
        CheckConstraint(
            """
                first_committee_id <> second_committee_id
                AND first_committee_id <> third_committee_id
                AND second_committee_id <> third_committee_id
            """,
                name="distinct_committees",
        ),
    )
    registration_id: Mapped[UUID] = mapped_column(
        Uuid,
        ForeignKey("registrations.id", ondelete="CASCADE"),
        primary_key=True,
    )
    emergency_contact: Mapped[str] = mapped_column(Text, nullable=False)
    grade_level: Mapped[str] = mapped_column(Text, nullable=False)
    institution_name: Mapped[str] = mapped_column(Text, nullable=False)
    previous_experience: Mapped[str] = mapped_column(Text, nullable=False)
    first_committee_id: Mapped[UUID] = mapped_column(
        Uuid,
        ForeignKey("committees.id", ondelete="CASCADE"),
        nullable=False,
    )
    second_committee_id: Mapped[UUID] = mapped_column(
        Uuid,
        ForeignKey("committees.id", ondelete="CASCADE"),
        nullable=False,
    )
    third_committee_id: Mapped[UUID] = mapped_column(
        Uuid,
        ForeignKey("committees.id", ondelete="CASCADE"),
        nullable=False,
    )
    dietary_requirements: Mapped[str | None] = mapped_column(Text, nullable=True)
    participation_reason: Mapped[str | None] = mapped_column(Text, nullable=True)
    has_paid: Mapped[bool] = mapped_column(
        Boolean,
        nullable=False,
        default=False,
        server_default=text("false"),
    )
    registration: Mapped[Registration] = relationship(
        back_populates="details",
    )


class Registration(TimestampMixin, Base):
    __tablename__ = "registrations"
    id: Mapped[UUID] = mapped_column(
        Uuid, primary_key=True, server_default=text("gen_random_uuid()")
    )
    name: Mapped[str] = mapped_column(nullable=False)
    email: Mapped[str] = mapped_column(nullable=False, unique=True)
    contact: Mapped[str] = mapped_column(nullable=False)
    type: Mapped[RegistrationType] = mapped_column(
        SQLAlchemyEnum(
            RegistrationType,
            name="registration_type",
            values_callable=lambda enum: [member.value for member in enum],
        ),
        nullable=False,
    )
    details: Mapped[DelegateDetail] = relationship(
        back_populates="registration",
        uselist=False,
        cascade="all, delete-orphan",
    )

    @validates("email")
    def normalize_email(self, _key: str, email: str) -> str:
        return email.strip().lower()
