
from pydantic import BaseModel, ConfigDict, Field
from datetime import date, datetime


# Data received when adding a project
class ProjectCreate(BaseModel):
    name: str = Field(min_length=1, max_length=200)
    category: str = Field(min_length=1, max_length=100)

    short_description: str = Field(min_length=1)

    detailed_description: str | None = None
    technologies: str | None = None

    github_url: str | None = Field(default=None, max_length=500)
    live_url: str | None = Field(default=None, max_length=500)
    thumbnail: str | None = Field(default=None, max_length=500)

    start_date: date | None = None
    end_date: date | None = None

    achievements: str | None = None


# Data received when updating a project
class ProjectUpdate(BaseModel):
    name: str | None = Field(default=None, max_length=200)
    category: str | None = Field(default=None, max_length=100)

    short_description: str | None = None

    detailed_description: str | None = None
    technologies: str | None = None

    github_url: str | None = Field(default=None, max_length=500)
    live_url: str | None = Field(default=None, max_length=500)
    thumbnail: str | None = Field(default=None, max_length=500)

    start_date: date | None = None
    end_date: date | None = None

    achievements: str | None = None


# Data returned to the frontend
class ProjectResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    user_profile_id: int

    name: str
    category: str
    short_description: str

    detailed_description: str | None = None
    technologies: str | None = None

    github_url: str | None = None
    live_url: str | None = None
    thumbnail: str | None = None

    start_date: date | None = None
    end_date: date | None = None

    achievements: str | None = None

    created_at: datetime
    updated_at: datetime
