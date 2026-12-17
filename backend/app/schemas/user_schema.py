
from pydantic import BaseModel, ConfigDict, Field
from datetime import datetime
from pydantic import BaseModel, EmailStr, ConfigDict, Field


# Data received when creating a user internally
class UserCreate(BaseModel):
    firebase_uid: str = Field(min_length=1, max_length=128)
    name: str = Field(min_length=1, max_length=150)
    email: EmailStr
    profile_picture: str | None = Field(default=None, max_length=500)


# Data returned to the frontend
class UserResponseSchema(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    email: EmailStr
    profile_picture: str | None = None

    created_at: datetime
    updated_at: datetime
