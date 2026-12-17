
from datetime import datetime

from sqlalchemy import (
    Integer,
    ForeignKey,
    JSON,
    String,
    DateTime,
    func,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.base import Base


class ResumeExtraction(Base):
    __tablename__ = "resume_extractions"

    # Primary Key
    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        index=True
    )

    # Foreign Key - One extraction belongs to one resume
    resume_id: Mapped[int] = mapped_column(
        ForeignKey("resumes.id", ondelete="CASCADE"),
        unique=True,
        nullable=False,
        index=True
    )

    # Complete validated AI extraction result
    extracted_data: Mapped[dict] = mapped_column(
        JSON,
        nullable=False
    )

    # AI extraction status
    extraction_status: Mapped[str] = mapped_column(
        String(50),
        default="completed",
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

    # Relationship
    resume = relationship(
        "Resume",
        back_populates="extraction"
    )
