
from pydantic import BaseModel, ConfigDict, Field
from datetime import date, datetime


# Data received when adding work experience
class ExperienceCreate(BaseModel):
    job_title: str = Field(min_length=1, max_length=150)
    company: str = Field(min_length=1, max_length=200)
    employment_type: str = Field(min_length=1, max_length=50)

    location: str | None = Field(default=None, max_length=150)

    start_date: date
    end_date: date | None = None
    currently_working: bool = False

    description: str | None = None
    technologies: str | None = None


# Data received when updating work experience
class ExperienceUpdate(BaseModel):
    job_title: str | None = Field(default=None, max_length=150)
    company: str | None = Field(default=None, max_length=200)
    employment_type: str | None = Field(default=None, max_length=50)

    location: str | None = Field(default=None, max_length=150)

    start_date: date | None = None
    end_date: date | None = None
    currently_working: bool | None = None

    description: str | None = None
    technologies: str | None = None


# Data returned to the frontend
class ExperienceResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    user_profile_id: int

    job_title: str
    company: str
    employment_type: str

    location: str | None = None

    start_date: date
    end_date: date | None = None
    currently_working: bool

    description: str | None = None
    technologies: str | None = None

    created_at: datetime
    updated_at: datetime
