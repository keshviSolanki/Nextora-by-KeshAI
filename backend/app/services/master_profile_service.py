
from typing import Any
from sqlalchemy.orm import Session, joinedload

from app.models.user import User
from app.models.user_profile import UserProfile


def get_master_profile_by_firebase_uid(
    db: Session,
    firebase_uid: str
) -> dict[str, Any]:

    # 1. Find the authenticated user and load their complete profile
    user = (
        db.query(User)
        .options(
            joinedload(User.profile).joinedload(UserProfile.educations),
            joinedload(User.profile).joinedload(UserProfile.experiences),
            joinedload(User.profile).joinedload(UserProfile.projects),
            joinedload(User.profile).joinedload(UserProfile.skills),
            joinedload(User.profile).joinedload(UserProfile.certifications),
        )
        .filter(User.firebase_uid == firebase_uid)
        .first()
    )

    if not user:
        raise ValueError("User not found.")

    if not user.profile:
        raise ValueError("Master Profile not found.")

    profile = user.profile

    # 2. Convert database records into a dictionary
    master_profile = {
        "profile": {
            "name": user.name,
            "email": user.email,
            "phone": profile.phone,
            "location": profile.location,
            "headline": profile.headline,
            "summary": profile.summary,
            "linkedin_url": profile.linkedin_url,
            "github_url": profile.github_url,
            "portfolio_url": profile.portfolio_url,
        },

        "education": [
            {
                "degree": item.degree,
                "specialization": item.specialization,
                "institution": item.institution,
                "university": item.university,
                "start_year": item.start_year,
                "end_year": item.end_year,
                "currently_studying": item.currently_studying,
                "grade": float(item.grade) if item.grade is not None else None,
                "description": item.description,
            }
            for item in profile.educations
        ],

        "experience": [
            {
                "job_title": item.job_title,
                "company": item.company,
                "employment_type": item.employment_type,
                "location": item.location,
                "start_date": item.start_date,
                "end_date": item.end_date,
                "currently_working": item.currently_working,
                "description": item.description,
                "technologies": item.technologies,
            }
            for item in profile.experiences
        ],

        "projects": [
            {
                "name": item.name,
                "category": item.category,
                "short_description": item.short_description,
                "detailed_description": item.detailed_description,
                "technologies": item.technologies,
                "github_url": item.github_url,
                "live_url": item.live_url,
                "thumbnail": item.thumbnail,
                "start_date": item.start_date,
                "end_date": item.end_date,
                "achievements": item.achievements,
            }
            for item in profile.projects
        ],

        "skills": [
            {
                "name": item.name,
                "category": item.category,
                "proficiency": item.proficiency,
                "years_of_experience": (
                    float(item.years_of_experience)
                    if item.years_of_experience is not None
                    else None
                ),
            }
            for item in profile.skills
        ],

        "certifications": [
            {
                "certification_type": item.certification_type,
                "name": item.name,
                "organization": item.organization,
                "issue_date": item.issue_date,
                "expiration_date": item.expiration_date,
                "credential_id": item.credential_id,
                "credential_url": item.credential_url,
            }
            for item in profile.certifications
        ],
    }

    return master_profile

