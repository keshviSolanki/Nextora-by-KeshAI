
from pydantic import BaseModel, ConfigDict, Field
from datetime import datetime
from decimal import Decimal


# Data received when adding a skill
class SkillCreate(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    category: str = Field(min_length=1, max_length=100)
    proficiency: str = Field(min_length=1, max_length=50)

    years_of_experience: Decimal | None = Field(
        default=None,
        ge=0,
        le=99.9
    )


# Data received when updating a skill
class SkillUpdate(BaseModel):
    name: str | None = Field(default=None, max_length=100)
    category: str | None = Field(default=None, max_length=100)
    proficiency: str | None = Field(default=None, max_length=50)

    years_of_experience: Decimal | None = Field(
        default=None,
        ge=0,
        le=99.9
    )


# Data returned to the frontend
class SkillResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    user_profile_id: int

    name: str
    category: str
    proficiency: str

    years_of_experience: Decimal | None = None

    source: str
    confirmed: bool

    created_at: datetime
    updated_at: datetime
