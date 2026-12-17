
from pydantic import BaseModel, ConfigDict, Field
from datetime import datetime


# Data received when adding a resume
class ResumeCreate(BaseModel):
    resume_name: str = Field(min_length=1, max_length=150)
    target_role: str = Field(min_length=1, max_length=150)

    original_filename: str = Field(min_length=1, max_length=255)

    file_type: str = Field(min_length=1, max_length=20)


# Data received when updating resume details
class ResumeUpdate(BaseModel):
    resume_name: str | None = Field(default=None, max_length=150)
    target_role: str | None = Field(default=None, max_length=150)


# Data returned to the frontend
class ResumeResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    user_profile_id: int

    resume_name: str
    target_role: str
    original_filename: str

    storage_key: str | None = None
    file_type: str
    file_size: int | None = None

    parsing_status: str
    summary: str | None = None

    is_default: bool

    created_at: datetime
    updated_at: datetime
