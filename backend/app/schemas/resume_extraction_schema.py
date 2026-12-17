
from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class ResumeExtractionCreate(BaseModel):
    resume_id: int
    extracted_data: dict
    extraction_status: str = Field(
        default="completed",
        max_length=50
    )


class ResumeExtractionUpdate(BaseModel):
    extracted_data: dict | None = None
    extraction_status: str | None = Field(
        default=None,
        max_length=50
    )


class ResumeExtractionResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    resume_id: int
    extracted_data: dict
    extraction_status: str
    created_at: datetime
    updated_at: datetime
