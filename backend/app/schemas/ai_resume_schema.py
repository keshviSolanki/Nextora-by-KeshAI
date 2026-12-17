
from pydantic import BaseModel, Field, ConfigDict
from datetime import date
from decimal import Decimal


# AI-extracted personal and professional information
class AIProfileData(BaseModel):
    phone: str | None = None
    location: str | None = None

    headline: str | None = None
    summary: str | None = None

    linkedin_url: str | None = None
    github_url: str | None = None
    portfolio_url: str | None = None


# AI-extracted education information
class AIEducationData(BaseModel):
    degree: str | None = None
    specialization: str | None = None
    institution: str | None = None
    university: str | None = None

    start_year: int | None = None
    end_year: int | None = None
    currently_studying: bool | None = None

    grade: Decimal | None = None
    description: str | None = None

    # AI-extracted work experience information
class AIExperienceData(BaseModel):
    job_title: str | None = None
    company: str | None = None
    employment_type: str | None = None
    location: str | None = None

    start_date: date | None = None
    end_date: date | None = None
    currently_working: bool | None = None

    description: str | None = None
    technologies: str | None = None

    # AI-extracted project information
class AIProjectData(BaseModel):
    name: str | None = None
    category: str | None = None
    short_description: str | None = None

    detailed_description: str | None = None
    technologies: str | None = None

    github_url: str | None = None
    live_url: str | None = None
    thumbnail: str | None = None

    start_date: date | None = None
    end_date: date | None = None

    achievements: str | None = None

# AI-extracted skills information
class AISkillData(BaseModel):
    name: str
    category: str | None = None
    proficiency: str | None = None
    years_of_experience: Decimal | None = None

    # AI-extracted certification information
class AICertificationData(BaseModel):
    certification_type: str | None = "Certification"
    name: str | None = None
    organization: str | None = None

    issue_date: date | None = None
    expiration_date: date | None = None

    credential_id: str | None = None
    credential_url: str | None = None

    # Complete AI resume extraction response
class AIResumeExtractionResponse(BaseModel):

    profile: AIProfileData | None = None

    education: list[AIEducationData] = Field(default_factory=list)
    experience: list[AIExperienceData] = Field(default_factory=list)
    projects: list[AIProjectData] = Field(default_factory=list)
    skills: list[AISkillData] = Field(default_factory=list)
    certifications: list[AICertificationData] = Field(default_factory=list)

    resume_summary: str | None = None