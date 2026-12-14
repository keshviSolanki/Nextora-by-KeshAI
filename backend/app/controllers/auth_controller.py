
from fastapi import HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy.exc import SQLAlchemyError
from firebase_admin.exceptions import FirebaseError

from app.schemas.auth_schema import (
    GoogleLoginRequest,
    UserResponse
)

from app.config.firebase import verify_firebase_token
from app.services.auth_service import get_or_create_user


def google_login_controller(
    request: GoogleLoginRequest,
    db: Session
) -> UserResponse:

    try:
        # 1. Verify Firebase ID token
        firebase_user = verify_firebase_token(request.id_token)

        # 2. Find existing user or create a new user
        user = get_or_create_user(db, firebase_user)

        # 3. Return user information
        return UserResponse.model_validate(user)

    except FirebaseError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired Firebase token"
        )

    except ValueError as error:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(error)
        )

    except SQLAlchemyError:
        db.rollback()

        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Database error occurred during login"
        )
