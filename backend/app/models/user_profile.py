
from datetime import datetime

from sqlalchemy import (
    String,
    Text,
    Boolean,
    DateTime,
    ForeignKey,
    Integer,
    func,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.base import Base


class UserProfile(Base):
    __tablename__ = "user_profiles"

    # Primary Key
    id: Mapped[int] = mapped_column(
        primary_key=True,
        index=True
    )

    # Relationship with User
    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id", ondelete="CASCADE"),
        unique=True,
        nullable=False,
        index=True
    )

    # Personal Information
    phone: Mapped[str | None] = mapped_column(String(20), nullable=True)
    location: Mapped[str | None] = mapped_column(String(150), nullable=True)

    # Professional Information
    headline: Mapped[str | None] = mapped_column(String(200), nullable=True)
    summary: Mapped[str | None] = mapped_column(Text, nullable=True)

    # Social Links
    linkedin_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    github_url: Mapped[str | None] = mapped_column(String(500), nullable=True)
    portfolio_url: Mapped[str | None] = mapped_column(String(500), nullable=True)

    # Profile Completion
    profile_completion_percentage: Mapped[int] = mapped_column(
        Integer,
        default=0,
        nullable=False
    )

    master_profile_completed: Mapped[bool] = mapped_column(
        Boolean,
        default=False,
        nullable=False
    )

    profile_completed_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True),
        nullable=True
    )

    onboarding_step: Mapped[str] = mapped_column(
        String(50),
        default="resume_upload",
        nullable=False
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

    # Reverse Relationship with User
    user = relationship("User", back_populates="profile")

    # Relationship with Education
    educations = relationship(
        "Education",
        back_populates="profile",
        cascade="all, delete-orphan"
    )

    # Relationship with Experience
    experiences = relationship(
        "Experience",
        back_populates="profile",
        cascade="all, delete-orphan"
    )

    # Relationship with Projects
    projects = relationship(
        "Project",
        back_populates="profile",
        cascade="all, delete-orphan"
    )

    # Relationship with Skills
    skills = relationship(
        "Skill",
        back_populates="profile",
        cascade="all, delete-orphan"
    )

    # Relationship with Certifications
    certifications = relationship(
        "Certification",
        back_populates="profile",
        cascade="all, delete-orphan"
    )

    # Relationship with Career Preferences
    career_preferences = relationship(
        "CareerPreference",
        back_populates="profile",
        uselist=False,
        cascade="all, delete-orphan"
    )

    # Relationship with resume 
    resumes = relationship(
    "Resume",
    back_populates="profile",
    cascade="all, delete-orphan"
)