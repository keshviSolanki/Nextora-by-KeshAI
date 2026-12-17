
from pydantic import BaseModel, ConfigDict, Field
from datetime import datetime


# Data received when creating a user profile
class UserProfileCreate(BaseModel):
    phone: str | None = Field(default=None, max_length=20)
    location: str | None = Field(default=None, max_length=150)

    headline: str | None = Field(default=None, max_length=200)
    summary: str | None = None

    linkedin_url: str | None = Field(default=None, max_length=500)
    github_url: str | None = Field(default=None, max_length=500)
    portfolio_url: str | None = Field(default=None, max_length=500)


# Data received when updating an existing profile
class UserProfileUpdate(BaseModel):
    phone: str | None = Field(default=None, max_length=20)
    location: str | None = Field(default=None, max_length=150)

    headline: str | None = Field(default=None, max_length=200)
    summary: str | None = None

    linkedin_url: str | None = Field(default=None, max_length=500)
    github_url: str | None = Field(default=None, max_length=500)
    portfolio_url: str | None = Field(default=None, max_length=500)


# Data returned to the frontend
class UserProfileResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    user_id: int

    phone: str | None = None
    location: str | None = None

    headline: str | None = None
    summary: str | None = None

    linkedin_url: str | None = None
    github_url: str | None = None
    portfolio_url: str | None = None

    profile_completion_percentage: int
    master_profile_completed: bool
    profile_completed_at: datetime | None = None
    onboarding_step: str

    created_at: datetime
    updated_at: datetime
