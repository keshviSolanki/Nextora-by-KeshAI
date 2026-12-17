
from pydantic import BaseModel, ConfigDict, Field
from datetime import datetime
from decimal import Decimal


# Data received when creating career preferences
class CareerPreferenceCreate(BaseModel):
    preferred_roles: list[str] = Field(default_factory=list)
    preferred_locations: list[str] = Field(default_factory=list)

    work_modes: list[str] = Field(default_factory=list)
    employment_types: list[str] = Field(default_factory=list)

    expected_salary_min: Decimal | None = Field(
        default=None,
        ge=0
    )

    expected_salary_max: Decimal | None = Field(
        default=None,
        ge=0
    )

    salary_currency: str = Field(
        default="INR",
        min_length=3,
        max_length=3
    )

    notice_period: str | None = Field(default=None, max_length=50)

    willing_to_relocate: bool | None = None


# Data received when updating career preferences
class CareerPreferenceUpdate(BaseModel):
    preferred_roles: list[str] | None = None
    preferred_locations: list[str] | None = None

    work_modes: list[str] | None = None
    employment_types: list[str] | None = None

    expected_salary_min: Decimal | None = Field(default=None, ge=0)
    expected_salary_max: Decimal | None = Field(default=None, ge=0)

    salary_currency: str | None = Field(
        default=None,
        min_length=3,
        max_length=3
    )

    notice_period: str | None = Field(default=None, max_length=50)

    willing_to_relocate: bool | None = None


# Data returned to the frontend
class CareerPreferenceResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    user_profile_id: int

    preferred_roles: list[str]
    preferred_locations: list[str]

    work_modes: list[str]
    employment_types: list[str]

    expected_salary_min: Decimal | None = None
    expected_salary_max: Decimal | None = None

    salary_currency: str

    notice_period: str | None = None
    willing_to_relocate: bool | None = None

    created_at: datetime
    updated_at: datetime
