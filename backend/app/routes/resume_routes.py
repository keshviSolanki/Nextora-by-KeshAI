
from fastapi import APIRouter, Depends, File, UploadFile
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.config.auth_dependency import get_current_firebase_user

from app.controllers.resume_controller import compare_resume_controller
from app.schemas.resume_comparison_schema import ResumeComparisonResponse


router = APIRouter(
    prefix="/resumes",
    tags=["Resumes"],
)


@router.post(
    "/compare",
    response_model=ResumeComparisonResponse
)
async def compare_resume(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    firebase_user: dict = Depends(get_current_firebase_user)
):
    return await compare_resume_controller(
        file=file,
        db=db,
        firebase_user=firebase_user
    )
