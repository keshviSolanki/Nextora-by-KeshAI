
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from firebase_admin.exceptions import FirebaseError

from app.config.firebase import verify_firebase_token


security = HTTPBearer()


def get_current_firebase_user(
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    try:
        decoded_token = verify_firebase_token(
            credentials.credentials
        )

        return decoded_token

    except (FirebaseError, ValueError):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired Firebase token"
        )
