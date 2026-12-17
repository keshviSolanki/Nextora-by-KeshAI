
from datetime import datetime

from sqlalchemy import (
    String,
    DateTime,
    ForeignKey,
    Boolean,
    Numeric,
    JSON,
    func,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.base import Base


class CareerPreference(Base):
    __tablename__ = "career_preferences"

    # Primary Key
    id: Mapped[int] = mapped_column(
        primary_key=True,
        index=True
    )

    # Foreign Key
    user_profile_id: Mapped[int] = mapped_column(
        ForeignKey("user_profiles.id", ondelete="CASCADE"),
        unique=True,
        nullable=False,
        index=True
    )

    # Preferred Job Roles
    preferred_roles: Mapped[list] = mapped_column(
        JSON,
        default=list,
        nullable=False
    )

    # Preferred Locations
    preferred_locations: Mapped[list] = mapped_column(
        JSON,
        default=list,
        nullable=False
    )

    # Work Preferences
    work_modes: Mapped[list] = mapped_column(
        JSON,
        default=list,
        nullable=False
    )

    employment_types: Mapped[list] = mapped_column(
        JSON,
        default=list,
        nullable=False
    )

    # Salary Expectations
    expected_salary_min: Mapped[float | None] = mapped_column(
        Numeric(12, 2),
        nullable=True
    )

    expected_salary_max: Mapped[float | None] = mapped_column(
        Numeric(12, 2),
        nullable=True
    )

    salary_currency: Mapped[str] = mapped_column(
        String(3),
        default="INR",
        nullable=False
    )

    # Availability
    notice_period: Mapped[str | None] = mapped_column(
        String(50),
        nullable=True
    )

    willing_to_relocate: Mapped[bool | None] = mapped_column(
        Boolean,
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
        back_populates="career_preferences"
    )
