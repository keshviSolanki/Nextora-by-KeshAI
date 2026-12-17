
from fastapi import HTTPException, UploadFile, status
from sqlalchemy.orm import Session

from app.services.resume_parser_service import extract_resume_text
from app.services.ai_resume_service import extract_resume_data_with_ai
from app.services.master_profile_service import get_master_profile_by_firebase_uid
from app.services.resume_comparison_service import compare_resume_with_master_profile

from app.schemas.resume_comparison_schema import ResumeComparisonResponse


async def compare_resume_controller(
    file: UploadFile,
    db: Session,
    firebase_user: dict
) -> ResumeComparisonResponse:

    # 1. Validate uploaded file
    if not file.filename:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Resume filename is missing."
        )

    # 2. Read uploaded file
    file_bytes = await file.read()

    # 3. Extract resume text
    try:
        resume_text = extract_resume_text(
            file_bytes=file_bytes,
            filename=file.filename
        )
    except ValueError as error:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(error)
        )

    # 4. Extract structured resume data using Groq AI
    try:
        extracted_data = extract_resume_data_with_ai(resume_text)

        extracted_data = extracted_data.model_dump(mode="json")

    except Exception:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="Unable to extract resume information using AI."
        )

    # 5. Get Firebase UID
    firebase_uid = firebase_user.get("uid")

    if not firebase_uid:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Firebase user ID is missing."
        )

    # 6. Load the authenticated user's Master Profile
    try:
        master_profile = get_master_profile_by_firebase_uid(
            db=db,
            firebase_uid=firebase_uid
        )
    except ValueError as error:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=str(error)
        )

    # 7. Compare extracted resume data with Master Profile
    try:
        comparison_result = compare_resume_with_master_profile(
            extracted_data=extracted_data,
            master_profile=master_profile
        )

        return ResumeComparisonResponse.model_validate(
            comparison_result
        )

    except Exception:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Unable to compare resume with Master Profile."
        )
