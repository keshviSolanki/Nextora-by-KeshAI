
from pydantic import BaseModel, ConfigDict, Field
from datetime import date, datetime


# Data received when adding a certification
class CertificationCreate(BaseModel):
    certification_type: str = Field(
        default="Certification",
        max_length=50
    )

    name: str = Field(min_length=1, max_length=200)
    organization: str = Field(min_length=1, max_length=200)

    issue_date: date | None = None
    expiration_date: date | None = None

    credential_id: str | None = Field(default=None, max_length=150)
    credential_url: str | None = Field(default=None, max_length=500)


# Data received when updating a certification
class CertificationUpdate(BaseModel):
    certification_type: str | None = Field(default=None, max_length=50)

    name: str | None = Field(default=None, max_length=200)
    organization: str | None = Field(default=None, max_length=200)

    issue_date: date | None = None
    expiration_date: date | None = None

    credential_id: str | None = Field(default=None, max_length=150)
    credential_url: str | None = Field(default=None, max_length=500)


# Data returned to the frontend
class CertificationResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    user_profile_id: int

    certification_type: str
    name: str
    organization: str

    issue_date: date | None = None
    expiration_date: date | None = None

    credential_id: str | None = None
    credential_url: str | None = None

    created_at: datetime
    updated_at: datetime
