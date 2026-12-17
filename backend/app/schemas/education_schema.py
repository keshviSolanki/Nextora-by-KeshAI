
from pydantic import BaseModel, ConfigDict, Field
from datetime import datetime
from decimal import Decimal


# Data received when adding education
class EducationCreate(BaseModel):
    degree: str = Field(min_length=1, max_length=150)
    specialization: str = Field(min_length=1, max_length=150)
    institution: str = Field(min_length=1, max_length=200)

    university: str | None = Field(default=None, max_length=200)

    start_year: int
    end_year: int | None = None

    currently_studying: bool = False

    grade: Decimal | None = None
    description: str | None = None


# Data received when updating education
class EducationUpdate(BaseModel):
    degree: str | None = Field(default=None, max_length=150)
    specialization: str | None = Field(default=None, max_length=150)
    institution: str | None = Field(default=None, max_length=200)

    university: str | None = Field(default=None, max_length=200)

    start_year: int | None = None
    end_year: int | None = None

    currently_studying: bool | None = None

    grade: Decimal | None = None
    description: str | None = None


# Data returned to the frontend
class EducationResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    user_profile_id: int

    degree: str
    specialization: str
    institution: str
    university: str | None = None

    start_year: int
    end_year: int | None = None

    currently_studying: bool
    grade: Decimal | None = None
    description: str | None = None

    created_at: datetime
    updated_at: datetime
