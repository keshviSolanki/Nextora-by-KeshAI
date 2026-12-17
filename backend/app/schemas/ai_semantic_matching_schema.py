
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, model_validator


SemanticSection = Literal[
    "profile",
    "education",
    "experience",
    "projects",
    "skills",
    "certifications",
]

ConfidenceLevel = Literal[
    "high",
    "medium",
    "low",
    "none",
]

SemanticRecommendation = Literal[
    "recommended_match",
    "needs_user_review",
    "keep_unmatched",
]


class AISemanticMatchItem(BaseModel):
    model_config = ConfigDict(extra="forbid")

    section: SemanticSection

    extracted_record_index: int = Field(ge=0)

    existing_record_index: int | None = Field(default=None, ge=0)

    is_match: bool

    confidence: float = Field(ge=0.0, le=1.0)

    confidence_level: ConfidenceLevel

    match_reason: str = Field(max_length=400)

    matched_fields: list[str] = Field(default_factory=list)

    conflicting_fields: list[str] = Field(default_factory=list)

    recommendation: SemanticRecommendation

    @model_validator(mode="after")
    def validate_decision(self):
        if set(self.matched_fields) & set(self.conflicting_fields):
            raise ValueError(
                "A field cannot be both matched and conflicting."
            )

        if self.confidence_level == "high":
            if not 0.85 <= self.confidence <= 1.0:
                raise ValueError("High confidence must be between 0.85 and 1.0.")

            if not self.is_match:
                raise ValueError("High confidence requires is_match=True.")

            if self.recommendation != "recommended_match":
                raise ValueError(
                    "High confidence requires recommended_match."
                )

            if self.existing_record_index is None:
                raise ValueError("A high-confidence match needs an existing index.")

        elif self.confidence_level == "medium":
            if not 0.60 <= self.confidence <= 0.84:
                raise ValueError("Medium confidence must be between 0.60 and 0.84.")

            if self.is_match:
                raise ValueError("Medium confidence cannot be a confirmed match.")

            if self.recommendation != "needs_user_review":
                raise ValueError(
                    "Medium confidence requires needs_user_review."
                )

            if self.existing_record_index is None:
                raise ValueError("A medium-confidence candidate needs an existing index.")

        elif self.confidence_level == "low":
            if not 0.30 <= self.confidence <= 0.59:
                raise ValueError("Low confidence must be between 0.30 and 0.59.")

            if self.is_match:
                raise ValueError("Low confidence cannot be a confirmed match.")

            if self.recommendation != "keep_unmatched":
                raise ValueError("Low confidence requires keep_unmatched.")

        elif self.confidence_level == "none":
            if not 0.0 <= self.confidence <= 0.29:
                raise ValueError("None confidence must be between 0.0 and 0.29.")

            if self.is_match:
                raise ValueError("None confidence cannot be a confirmed match.")

            if self.existing_record_index is not None:
                raise ValueError("None confidence must have a null existing index.")

            if self.recommendation != "keep_unmatched":
                raise ValueError("None confidence requires keep_unmatched.")

        return self


class AISemanticMatchingResponse(BaseModel):
    model_config = ConfigDict(extra="forbid")

    section: SemanticSection

    matches: list[AISemanticMatchItem]

    @model_validator(mode="after")
    def validate_sections(self):
        for match in self.matches:
            if match.section != self.section:
                raise ValueError(
                    "Every match section must equal the response section."
                )

        extracted_indices = [
            match.extracted_record_index for match in self.matches
        ]

        if len(extracted_indices) != len(set(extracted_indices)):
            raise ValueError(
                "Duplicate extracted_record_index values are not allowed."
            )

        return self
