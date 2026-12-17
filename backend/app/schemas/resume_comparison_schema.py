
from typing import Any

from pydantic import BaseModel, ConfigDict


# Complete resume comparison response
class ResumeComparisonResponse(BaseModel):
    model_config = ConfigDict(extra="forbid")

    profile: dict[str, Any]

    education: dict[str, Any]
    experience: dict[str, Any]
    projects: dict[str, Any]
    skills: dict[str, Any]
    certifications: dict[str, Any]

    summary: dict[str, Any]
