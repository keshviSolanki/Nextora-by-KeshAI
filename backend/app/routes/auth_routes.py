
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.schemas.auth_schema import GoogleLoginRequest, UserResponse
from app.controllers.auth_controller import google_login_controller


# Create authentication router
router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


# Google Login API
@router.post("/google", response_model=UserResponse)
def google_login(
    request: GoogleLoginRequest,
    db: Session = Depends(get_db)
):
    return google_login_controller(request, db)
