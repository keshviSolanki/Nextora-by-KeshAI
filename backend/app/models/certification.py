
from datetime import date, datetime

from sqlalchemy import (
    String,
    Date,
    DateTime,
    ForeignKey,
    func,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.base import Base


class Certification(Base):
    __tablename__ = "certifications"

    # Primary Key
    id: Mapped[int] = mapped_column(
        primary_key=True,
        index=True
    )

    # Foreign Key
    user_profile_id: Mapped[int] = mapped_column(
        ForeignKey("user_profiles.id", ondelete="CASCADE"),
        nullable=False,
        index=True
    )

    # Certification Details
    certification_type: Mapped[str] = mapped_column(
        String(50),
        default="Certification",
        nullable=False
    )

    name: Mapped[str] = mapped_column(
        String(200),
        nullable=False
    )

    organization: Mapped[str] = mapped_column(
        String(200),
        nullable=False
    )

    # Dates
    issue_date: Mapped[date | None] = mapped_column(
        Date,
        nullable=True
    )

    expiration_date: Mapped[date | None] = mapped_column(
        Date,
        nullable=True
    )

    # Credential Details
    credential_id: Mapped[str | None] = mapped_column(
        String(150),
        nullable=True
    )

    credential_url: Mapped[str | None] = mapped_column(
        String(500),
        nullable=True
    )

    # Timestamps
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False
    )

    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False
    )

    # Relationship
    profile = relationship(
        "UserProfile",
        back_populates="certifications"
    )
