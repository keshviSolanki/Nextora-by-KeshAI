
from datetime import datetime

from sqlalchemy import (
    String,
    Text,
    DateTime,
    ForeignKey,
    Boolean,
    Integer,
    func,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.base import Base


class Resume(Base):
    __tablename__ = "resumes"

    id: Mapped[int] = mapped_column(
        primary_key=True,
        index=True
    )

    user_profile_id: Mapped[int] = mapped_column(
        ForeignKey("user_profiles.id", ondelete="CASCADE"),
        nullable=False,
        index=True
    )

    # Resume Details
    resume_name: Mapped[str] = mapped_column(
        String(150),
        nullable=False
    )

    target_role: Mapped[str] = mapped_column(
        String(150),
        nullable=False
    )

    original_filename: Mapped[str] = mapped_column(
        String(255),
        nullable=False
    )

    # File Storage Details
    storage_key: Mapped[str | None] = mapped_column(
        String(500),
        nullable=True
    )

    file_type: Mapped[str] = mapped_column(
        String(20),
        nullable=False
    )

    file_size: Mapped[int | None] = mapped_column(
        Integer,
        nullable=True
    )

    # Resume Processing
    parsing_status: Mapped[str] = mapped_column(
        String(50),
        default="pending",
        nullable=False
    )

    summary: Mapped[str | None] = mapped_column(
        Text,
        nullable=True
    )

    is_default: Mapped[bool] = mapped_column(
        Boolean,
        default=False,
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

    # Relationship with Master Profile
    profile = relationship(
        "UserProfile",
        back_populates="resumes"
    )

    # Relationship - One resume has one AI extraction
    extraction = relationship(
        "ResumeExtraction",
        back_populates="resume",
        uselist=False,
        cascade="all, delete-orphan"
    )