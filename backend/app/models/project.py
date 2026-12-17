
from datetime import date, datetime

from sqlalchemy import (
    String,
    Text,
    Date,
    DateTime,
    ForeignKey,
    func,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.base import Base


class Project(Base):
    __tablename__ = "projects"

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

    # Basic Project Details
    name: Mapped[str] = mapped_column(
        String(200),
        nullable=False
    )

    category: Mapped[str] = mapped_column(
        String(100),
        nullable=False
    )

    short_description: Mapped[str] = mapped_column(
        Text,
        nullable=False
    )

    detailed_description: Mapped[str | None] = mapped_column(
        Text,
        nullable=True
    )

    # Technologies
    technologies: Mapped[str | None] = mapped_column(
        Text,
        nullable=True
    )

    # Project Links
    github_url: Mapped[str | None] = mapped_column(
        String(500),
        nullable=True
    )

    live_url: Mapped[str | None] = mapped_column(
        String(500),
        nullable=True
    )

    thumbnail: Mapped[str | None] = mapped_column(
        String(500),
        nullable=True
    )

    # Project Duration
    start_date: Mapped[date | None] = mapped_column(
        Date,
        nullable=True
    )

    end_date: Mapped[date | None] = mapped_column(
        Date,
        nullable=True
    )

    # Achievements
    achievements: Mapped[str | None] = mapped_column(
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
    profile = relationship(
        "UserProfile",
        back_populates="projects"
    )
