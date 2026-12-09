from enum import Enum
from uuid import UUID

from sqlalchemy import (
    Boolean,
    Enum as SQLAlchemyEnum,
    ForeignKey,
    Text,
    UniqueConstraint,
    Uuid,
    text,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship, validates

from app.core.database import Base, TimestampMixin


class MailKind(str, Enum):
    REGISTRATION = "REGISTRATION"
    PAYMENT_CONFIRMATION = "PAYMENT_CONFIRMATION"


class Admin(TimestampMixin, Base):
    __tablename__ = "admins"

    id: Mapped[UUID] = mapped_column(
        Uuid, primary_key=True, server_default=text("gen_random_uuid()")
    )
    email: Mapped[str] = mapped_column(nullable=False, unique=True)
    name: Mapped[str | None] = mapped_column(Text, nullable=True)
    is_active: Mapped[bool] = mapped_column(
        Boolean,
        nullable=False,
        default=True,
        server_default=text("true"),
    )
    oauths: Mapped[list["AdminOAuth"]] = relationship(
        back_populates="admin",
        cascade="all, delete-orphan",
    )

    @validates("email")
    def normalize_email(self, _key: str, email: str) -> str:
        return email.strip().lower()


class AdminOAuth(TimestampMixin, Base):
    __tablename__ = "admin_oauths"
    __table_args__ = (
        UniqueConstraint(
            "provider",
            "provider_user_id",
            name="uq_admin_oauths_provider_user",
        ),
    )

    id: Mapped[UUID] = mapped_column(
        Uuid, primary_key=True, server_default=text("gen_random_uuid()")
    )
    admin_id: Mapped[UUID] = mapped_column(
        Uuid,
        ForeignKey("admins.id", ondelete="CASCADE"),
        nullable=False,
    )
    provider: Mapped[str] = mapped_column(Text, nullable=False)
    provider_user_id: Mapped[str] = mapped_column(Text, nullable=False)
    email: Mapped[str] = mapped_column(Text, nullable=False)
    admin: Mapped[Admin] = relationship(back_populates="oauths")

    @validates("email")
    def normalize_email(self, _key: str, email: str) -> str:
        return email.strip().lower()


class RegistrationMail(TimestampMixin, Base):
    __tablename__ = "registration_mails"

    id: Mapped[UUID] = mapped_column(
        Uuid, primary_key=True, server_default=text("gen_random_uuid()")
    )
    registration_id: Mapped[UUID] = mapped_column(
        Uuid,
        ForeignKey("registrations.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    message_id: Mapped[str] = mapped_column(Text, nullable=False)
    kind: Mapped[MailKind] = mapped_column(
        SQLAlchemyEnum(
            MailKind,
            name="mail_kind",
            values_callable=lambda enum: [member.value for member in enum],
        ),
        nullable=False,
    )
