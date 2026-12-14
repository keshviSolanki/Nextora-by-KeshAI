
from pydantic import BaseModel, ConfigDict


# Data received from frontend
class GoogleLoginRequest(BaseModel):
    id_token: str


# User data returned to frontend
class UserResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    email: str
    profile_picture: str | None = None
