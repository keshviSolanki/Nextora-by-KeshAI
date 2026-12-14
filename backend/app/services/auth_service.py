
from sqlalchemy.orm import Session
from sqlalchemy import select

from app.models.user import User


def get_or_create_user(db: Session, firebase_user: dict):
    # 1. Get Firebase UID
    firebase_uid = firebase_user.get("uid")

    # 2. Get basic user details
    email = firebase_user.get("email")
    name = firebase_user.get("name")
    profile_picture = firebase_user.get("picture")

    # 3. Validate required information
    if not firebase_uid or not email:
        raise ValueError("Firebase user ID and email are required")

    if not name:
        name = email.split("@")[0]

    # 4. Check whether user already exists
    statement = select(User).where(
        User.firebase_uid == firebase_uid
    )

    existing_user = db.scalar(statement)

    # 5. Return existing user
    if existing_user:
        return existing_user

    # 6. Create a new user
    new_user = User(
        firebase_uid=firebase_uid,
        name=name,
        email=email,
        profile_picture=profile_picture
    )

    # 7. Save user in PostgreSQL
    db.add(new_user)
    db.commit()

    # 8. Refresh to get database-generated values
    db.refresh(new_user)

    return new_user
