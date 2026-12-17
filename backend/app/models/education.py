
from datetime import datetime

from sqlalchemy import (
    String,
    Text,
    Boolean,
    DateTime,
    ForeignKey,
    Integer,
    Numeric,
    func,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.base import Base


class Education(Base):
    __tablename__ = "educations"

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

    # Education Details
    degree: Mapped[str] = mapped_column(String(150), nullable=False)

    specialization: Mapped[str] = mapped_column(
        String(150),
        nullable=False
    )

    institution: Mapped[str] = mapped_column(
        String(200),
        nullable=False
    )

    university: Mapped[str | None] = mapped_column(
        String(200),
        nullable=True
    )

    # Duration
    start_year: Mapped[int] = mapped_column(Integer, nullable=False)

    end_year: Mapped[int | None] = mapped_column(
        Integer,
        nullable=True
    )

    currently_studying: Mapped[bool] = mapped_column(
        Boolean,
        default=False,
        nullable=False
    )

    # Academic Performance
    grade: Mapped[float | None] = mapped_column(
        Numeric(4, 2),
        nullable=True
    )

    # Additional Information
    description: Mapped[str | None] = mapped_column(
        Text,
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
    profile = relationship("UserProfile", back_populates="educations")
