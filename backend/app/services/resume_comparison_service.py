from __future__ import annotations

import json
import math
import re
from collections.abc import Callable
from datetime import date, datetime
from decimal import Decimal, InvalidOperation
from pathlib import Path
from typing import Any
from urllib.parse import urlsplit, urlunsplit
from app.services.ai_semantic_matching_service import find_semantic_matches


# ============================================================
# CONFIGURATION & SCHEMA ALLOWLISTS
# ============================================================

BASE_DIR = Path(__file__).resolve().parents[2]
MASTER_PROFILE_FILE = BASE_DIR / "test_data" / "master_profile_sample.json"

# Deterministic match score indicator.
# IMPORTANT: `1.0` represents an unambiguous deterministic exact-key or
# alias-key rule match — NOT an AI-generated semantic confidence score.
DETERMINISTIC_MATCH_CONFIDENCE = 1.0

# Exact field allowlists aligned with app/schemas/ai_resume_schema.py.
# Using allowlists ensures protected fields (user name, email, firebase_uid,
# career_preferences) and DB metadata (id, user_id, timestamps) are never
# compared or reported as missing/not_found.
PROFILE_FIELDS: tuple[str, ...] = (
    "phone",
    "location",
    "headline",
    "summary",
    "linkedin_url",
    "github_url",
    "portfolio_url",
)

EDUCATION_FIELDS: tuple[str, ...] = (
    "degree",
    "specialization",
    "institution",
    "university",
    "start_year",
    "end_year",
    "currently_studying",
    "grade",
    "description",
)

EXPERIENCE_FIELDS: tuple[str, ...] = (
    "job_title",
    "company",
    "employment_type",
    "location",
    "start_date",
    "end_date",
    "currently_working",
    "description",
    "technologies",
)

PROJECT_FIELDS: tuple[str, ...] = (
    "name",
    "category",
    "short_description",
    "detailed_description",
    "technologies",
    "github_url",
    "live_url",
    "thumbnail",
    "start_date",
    "end_date",
    "achievements",
)

SKILL_FIELDS: tuple[str, ...] = (
    "name",
    "category",
    "proficiency",
    "years_of_experience",
)

CERTIFICATION_FIELDS: tuple[str, ...] = (
    "certification_type",
    "name",
    "organization",
    "issue_date",
    "expiration_date",
    "credential_id",
    "credential_url",
)

PROTECTED_FIELDS: frozenset[str] = frozenset({
    "name",          # Protected on profile only; allowed on project/skill/cert via allowlists
    "full_name",
    "email",
    "firebase_uid",
    "uid",
    "user",
    "user_id",
    "id",
    "career_preferences",
    "created_at",
    "updated_at",
})

PROFILE_EXCLUDED_FIELDS: frozenset[str] = PROTECTED_FIELDS

NUMERIC_FIELDS: frozenset[str] = frozenset({
    "grade",
    "years_of_experience",
    "start_year",
    "end_year",
})

DATE_FIELDS: frozenset[str] = frozenset({
    "start_date",
    "end_date",
    "issue_date",
    "expiration_date",
})

URL_FIELDS: frozenset[str] = frozenset({
    "linkedin_url",
    "github_url",
    "portfolio_url",
    "live_url",
    "thumbnail",
    "credential_url",
})

PHONE_FIELDS: frozenset[str] = frozenset({"phone"})
TECHNOLOGY_FIELDS: frozenset[str] = frozenset({"technologies"})
EMPLOYMENT_TYPE_FIELDS: frozenset[str] = frozenset({"employment_type"})
ORGANIZATION_FIELDS: frozenset[str] = frozenset({
    "institution",
    "university",
    "company",
    "organization",
})
CREDENTIAL_ID_FIELDS: frozenset[str] = frozenset({"credential_id"})

# Conservative, collision-free skill alias map (keys are post-cleanup lowercase).
# Distinct technologies (e.g., java vs javascript, c vs c++ vs c#, sql vs mysql
# vs postgresql, react vs react native, mongo vs mongoose, redux vs redux toolkit,
# node vs nodemon) remain strictly separate.
SKILL_ALIASES: dict[str, str] = {
    "react": "react.js",
    "reactjs": "react.js",
    "react js": "react.js",
    "react.js": "react.js",

    "node": "node.js",
    "nodejs": "node.js",
    "node js": "node.js",
    "node.js": "node.js",

    "express": "express.js",
    "expressjs": "express.js",
    "express js": "express.js",
    "express.js": "express.js",

    "next": "next.js",
    "nextjs": "next.js",
    "next js": "next.js",
    "next.js": "next.js",

    "vue": "vue.js",
    "vuejs": "vue.js",
    "vue js": "vue.js",
    "vue.js": "vue.js",

    "js": "javascript",
    "java script": "javascript",
    "javascript": "javascript",
    "ecmascript": "javascript",

    "ts": "typescript",
    "type script": "typescript",
    "typescript": "typescript",

    "html5": "html",
    "css3": "css",

    "rtk": "redux toolkit",
    "redux-toolkit": "redux toolkit",
    "redux toolkit": "redux toolkit",
    "@reduxjs/toolkit": "redux toolkit",

    "postgres": "postgresql",
    "postgre sql": "postgresql",
    "postgresql": "postgresql",

    "mongo": "mongodb",
    "mongo db": "mongodb",
    "mongodb": "mongodb",

    "lang chain": "langchain",
    "langchain": "langchain",
    "lang graph": "langgraph",
    "langgraph": "langgraph",

    "faiss vector database": "faiss",
    "faiss vector db": "faiss",
    "faiss": "faiss",

    "socketio": "socket.io",
    "socket io": "socket.io",
    "socket.io": "socket.io",

    "tailwind": "tailwind css",
    "tailwindcss": "tailwind css",
    "tailwind css": "tailwind css",

    "fastapi": "fastapi",
    "fast api": "fastapi",

    "rest api": "rest apis",
    "rest apis": "rest apis",
    "restful api": "rest apis",
    "restful apis": "rest apis",

    "jwt token": "jwt",
    "jwt tokens": "jwt",
    "json web token": "jwt",
    "json web tokens": "jwt",
    "jwt authentication": "jwt",

    "oauth2": "oauth 2.0",
    "oauth 2": "oauth 2.0",
    "oauth 2.0": "oauth 2.0",

    "github actions": "github actions",
    "gh actions": "github actions",

    "cicd": "ci/cd",
    "ci cd": "ci/cd",
    "ci/cd": "ci/cd",

    "aws": "aws",
    "amazon web services": "aws",

    "gcp": "gcp",
    "google cloud": "gcp",
    "google cloud platform": "gcp",
}

# Safe degree abbreviation normalization for deterministic education matching.
DEGREE_ALIASES: dict[str, str] = {
    "be": "bachelor of engineering",
    "b e": "bachelor of engineering",
    "btech": "bachelor of technology",
    "b tech": "bachelor of technology",
    "me": "master of engineering",
    "m e": "master of engineering",
    "mtech": "master of technology",
    "m tech": "master of technology",
    "bsc": "bachelor of science",
    "b sc": "bachelor of science",
    "msc": "master of science",
    "m sc": "master of science",
    "bca": "bachelor of computer applications",
    "mca": "master of computer applications",
    "bba": "bachelor of business administration",
    "mba": "master of business administration",
}

# Safe employment type normalization so "Full Time" == "Full-time".
EMPLOYMENT_TYPE_ALIASES: dict[str, str] = {
    "full time": "full-time",
    "fulltime": "full-time",
    "part time": "part-time",
    "parttime": "part-time",
    "intern": "internship",
    "internship": "internship",
    "contract": "contract",
    "contractor": "contract",
    "freelance": "freelance",
    "freelancer": "freelance",
}

# Type alias for pluggable record matchers (enables Phase 2 AI semantic project matcher).
MatchResult = tuple[int | None, dict[str, Any]]
RecordMatcher = Callable[[dict[str, Any], list[dict[str, Any]], set[int]], MatchResult]
SemanticMatcher = Callable[
    [
        str,
        list[dict[str, Any]],
        list[dict[str, Any]],
        dict[str, Any] | None,
    ],
    Any,
]

COLLECTION_CATEGORIES: tuple[str, ...] = (
    "education",
    "experience",
    "projects",
    "skills",
    "certifications",
)

_NUMBER_PATTERN = re.compile(r"^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$")
_UNICODE_DASHES_PATTERN = re.compile(r"[\u2010-\u2015\u2212]+")


# ============================================================
# FILE LOADING & SAFE JSON CONVERSION
# ============================================================

def load_master_profile() -> dict[str, Any]:
    """Load the JSON-based Master Profile used for local testing."""
    if not MASTER_PROFILE_FILE.exists():
        raise FileNotFoundError(
            f"Master Profile file not found: {MASTER_PROFILE_FILE}"
        )

    with MASTER_PROFILE_FILE.open("r", encoding="utf-8") as file:
        data = json.load(file)

    if not isinstance(data, dict):
        raise ValueError(
            f"Master Profile JSON must be an object, got {type(data).__name__}."
        )

    return data


def to_json_safe(value: Any) -> Any:
    """Recursively copy values into strictly JSON-serializable structures.

    Prevents mutation of input dictionaries and converts Decimal, date,
    datetime, tuple, and set objects safely if passed directly without prior
    Pydantic model_dump(mode="json").
    """
    if value is None or isinstance(value, (bool, int, str)):
        return value

    if isinstance(value, float):
        return value if math.isfinite(value) else None

    if isinstance(value, Decimal):
        return float(value) if value.is_finite() else None

    if isinstance(value, datetime):
        return value.date().isoformat()

    if isinstance(value, date):
        return value.isoformat()

    if isinstance(value, dict):
        return {str(k): to_json_safe(v) for k, v in value.items()}

    if isinstance(value, (list, tuple, set, frozenset)):
        return [to_json_safe(item) for item in value]

    return str(value)


def _extract_dict_section(container: dict[str, Any], key: str) -> dict[str, Any]:
    """Safely fetch a dictionary section without mutating the source."""
    value = container.get(key)
    if value is None:
        return {}
    if not isinstance(value, dict):
        raise TypeError(f"Expected '{key}' to be a dict, got {type(value).__name__}.")
    return to_json_safe(value)


def _extract_record_list(container: dict[str, Any], key: str) -> list[dict[str, Any]]:
    """Safely fetch a list-of-dicts section without mutating the source."""
    value = container.get(key)
    if value is None:
        return []
    if not isinstance(value, list):
        raise TypeError(f"Expected '{key}' to be a list, got {type(value).__name__}.")

    records: list[dict[str, Any]] = []
    for index, item in enumerate(value):
        if not isinstance(item, dict):
            raise TypeError(
                f"Expected '{key}[{index}]' to be a dict, got {type(item).__name__}."
            )
        records.append(to_json_safe(item))
    return records


# ============================================================
# MISSING / NULL / EMPTY CLASSIFICATION
# ============================================================

def classify_missing_reason(mapping: dict[str, Any], field: str) -> str | None:
    """Distinguish omitted, null, empty-string, and empty-collection values.

    Returns None when the field contains a substantive value.
    """
    if field not in mapping:
        return "omitted"

    value = mapping[field]

    if value is None:
        return "null"

    if isinstance(value, str) and not value.strip():
        return "empty_string"

    if isinstance(value, (list, dict)) and len(value) == 0:
        return "empty_collection"

    return None


# ============================================================
# NORMALIZATION & EQUALITY HELPERS
# ============================================================

def normalize_value(value: Any) -> Any:
    """Normalize whitespace and casing for general string values."""
    if value is None:
        return None

    if isinstance(value, datetime):
        return value.date().isoformat()

    if isinstance(value, date):
        return value.isoformat()

    if isinstance(value, str):
        cleaned = re.sub(r"\s+", " ", value.strip())
        if not cleaned:
            return None
        return cleaned.casefold()

    return value


def to_finite_decimal(value: Any) -> Decimal | None:
    """Convert numbers or numeric strings to finite Decimal, rejecting booleans."""
    if isinstance(value, bool) or value is None:
        return None

    if isinstance(value, Decimal):
        return value if value.is_finite() else None

    if isinstance(value, (int, float)):
        if isinstance(value, float) and not math.isfinite(value):
            return None
        try:
            dec = Decimal(str(value))
            return dec if dec.is_finite() else None
        except InvalidOperation:
            return None

    if isinstance(value, str):
        cleaned = value.strip()
        if not cleaned or not _NUMBER_PATTERN.match(cleaned):
            return None
        try:
            dec = Decimal(cleaned)
            return dec if dec.is_finite() else None
        except InvalidOperation:
            return None

    return None


def normalize_phone(value: Any) -> str | None:
    """Normalize phone formatting while preserving an optional leading '+'."""
    if not isinstance(value, str):
        return normalize_value(value)

    cleaned = value.strip()
    if not cleaned:
        return None

    has_plus = cleaned.startswith("+")
    digits = re.sub(r"\D", "", cleaned)
    if not digits:
        return None

    return f"+{digits}" if has_plus else digits


def normalize_url(value: Any) -> str | None:
    """Normalize URL scheme/host casing and trailing slashes safely."""
    if not isinstance(value, str):
        return normalize_value(value)

    cleaned = value.strip()
    if not cleaned:
        return None

    parts = urlsplit(cleaned)
    if not parts.scheme or not parts.netloc:
        return cleaned.rstrip("/")

    scheme = parts.scheme.lower()
    netloc = parts.netloc.lower()

    if scheme == "http" and netloc.endswith(":80"):
        netloc = netloc[:-3]
    elif scheme == "https" and netloc.endswith(":443"):
        netloc = netloc[:-4]

    path = parts.path.rstrip("/")
    return urlunsplit((scheme, netloc, path, parts.query, parts.fragment))


def normalize_organization_text(value: Any) -> str | None:
    """Normalize college, university, company, or issuing org names safely."""
    base = normalize_value(value)
    if base is None or not isinstance(base, str):
        return None

    base = _UNICODE_DASHES_PATTERN.sub("-", base)
    base = re.sub(r"\s*&\s*", " and ", base)
    base = re.sub(r"\s+", " ", base).strip(" ,.;")
    return base or None


def normalize_degree_name(value: Any) -> str | None:
    """Normalize degree formatting and unambiguous academic abbreviations."""
    base = normalize_value(value)
    if base is None or not isinstance(base, str):
        return None

    collapsed = re.sub(r"[.\-]+", " ", base)
    collapsed = re.sub(r"\s+", " ", collapsed).strip()
    return DEGREE_ALIASES.get(collapsed, collapsed) or None


def normalize_employment_type(value: Any) -> str | None:
    """Normalize harmless hyphen/spacing differences in employment types."""
    base = normalize_value(value)
    if base is None or not isinstance(base, str):
        return None

    cleaned = _UNICODE_DASHES_PATTERN.sub("-", base).replace("-", " ")
    cleaned = re.sub(r"\s+", " ", cleaned).strip()
    return EMPLOYMENT_TYPE_ALIASES.get(cleaned, cleaned) or None


def normalize_project_name(value: Any) -> str | None:
    """Normalize project names deterministically for Phase 1 exact matching."""
    base = normalize_value(value)
    if base is None or not isinstance(base, str):
        return None

    normalized = _UNICODE_DASHES_PATTERN.sub("-", base)
    normalized = re.sub(r"\s*([\-:|])\s*", r" \1 ", normalized)
    normalized = re.sub(r"\s+", " ", normalized).strip(" .,:;-|")
    return normalized or None


def normalize_skill_name(name: Any) -> str | None:
    """Normalize skill names and resolve safe aliases without cross-collisions.

    Preserves '+', '#', '.', and '/' so distinct skills (e.g., C, C++, C#,
    React.js, Node.js, CI/CD) do not collapse into one another.
    """
    base = normalize_value(name)
    if base is None or not isinstance(base, str):
        return None

    cleaned = _UNICODE_DASHES_PATTERN.sub("-", base)
    cleaned = re.sub(r"\s*/\s*", "/", cleaned)
    cleaned = re.sub(r"\s+", " ", cleaned).strip(" ,;")

    if not cleaned:
        return None

    return SKILL_ALIASES.get(cleaned, cleaned)


def normalize_skill_category(value: Any) -> str | None:
    """Normalize harmless spacing variations around '/' in category names."""
    base = normalize_value(value)
    if base is None or not isinstance(base, str):
        return None

    cleaned = re.sub(r"\s*/\s*", " / ", base)
    return re.sub(r"\s+", " ", cleaned).strip() or None


def split_technologies(value: Any) -> list[str]:
    """Split a comma/semicolon-separated technologies string outside parentheses."""
    if value is None:
        return []

    if isinstance(value, list):
        return [str(item).strip() for item in value if str(item).strip()]

    if not isinstance(value, str):
        text = str(value).strip()
        return [text] if text else []

    tokens: list[str] = []
    buffer: list[str] = []
    paren_depth = 0

    for char in value:
        if char == "(":
            paren_depth += 1
            buffer.append(char)
        elif char == ")":
            if paren_depth > 0:
                paren_depth -= 1
            buffer.append(char)
        elif char in {",", ";"} and paren_depth == 0:
            token = "".join(buffer).strip()
            if token:
                tokens.append(token)
            buffer = []
        else:
            buffer.append(char)

    tail = "".join(buffer).strip()
    if tail:
        tokens.append(tail)

    return tokens


def normalize_technologies_set(value: Any) -> frozenset[str] | None:
    """Convert technologies strings into normalized alias-aware token sets."""
    tokens = split_technologies(value)
    normalized_tokens: set[str] = set()

    for token in tokens:
        norm = normalize_skill_name(token)
        if norm:
            normalized_tokens.add(norm)

    return frozenset(normalized_tokens) if normalized_tokens else None


def _parse_iso_date(value: Any) -> date | None:
    """Safely parse ISO YYYY-MM-DD dates from date/datetime/str values."""
    if isinstance(value, datetime):
        return value.date()
    if isinstance(value, date):
        return value
    if isinstance(value, str):
        cleaned = value.strip()
        if not cleaned:
            return None
        try:
            return date.fromisoformat(cleaned)
        except ValueError:
            return None
    return None


def values_are_equal(
    old_value: Any,
    new_value: Any,
    field_name: str | None = None,
    category: str | None = None,
) -> bool:
    """Type-safe equality check tailored to resume field semantics."""
    # Guard bool first because bool is a subclass of int in Python.
    if isinstance(old_value, bool) or isinstance(new_value, bool):
        return (
            isinstance(old_value, bool)
            and isinstance(new_value, bool)
            and old_value is new_value
        )

    # Numeric fields: compare via finite Decimal so 8.8 == "8.8" == "8.80".
    if field_name in NUMERIC_FIELDS:
        old_dec = to_finite_decimal(old_value)
        new_dec = to_finite_decimal(new_value)
        if old_dec is not None and new_dec is not None:
            return old_dec == new_dec
        return normalize_value(old_value) == normalize_value(new_value)

    if isinstance(old_value, (int, float, Decimal)) and isinstance(
        new_value, (int, float, Decimal)
    ):
        old_dec = to_finite_decimal(old_value)
        new_dec = to_finite_decimal(new_value)
        if old_dec is not None and new_dec is not None:
            return old_dec == new_dec
        return False

    if field_name in DATE_FIELDS:
        old_dt = _parse_iso_date(old_value)
        new_dt = _parse_iso_date(new_value)
        if old_dt is not None and new_dt is not None:
            return old_dt == new_dt
        return normalize_value(old_value) == normalize_value(new_value)

    if field_name in PHONE_FIELDS:
        return normalize_phone(old_value) == normalize_phone(new_value)

    if field_name in URL_FIELDS:
        return normalize_url(old_value) == normalize_url(new_value)

    if field_name in TECHNOLOGY_FIELDS:
        return normalize_technologies_set(old_value) == normalize_technologies_set(
            new_value
        )

    if field_name in EMPLOYMENT_TYPE_FIELDS:
        return normalize_employment_type(old_value) == normalize_employment_type(
            new_value
        )

    if field_name in CREDENTIAL_ID_FIELDS:
        old_id = (
            re.sub(r"\s+", " ", old_value.strip())
            if isinstance(old_value, str)
            else old_value
        )
        new_id = (
            re.sub(r"\s+", " ", new_value.strip())
            if isinstance(new_value, str)
            else new_value
        )
        return old_id == new_id

    if category == "skill" and field_name == "name":
        return normalize_skill_name(old_value) == normalize_skill_name(new_value)

    if category == "skill" and field_name == "category":
        return normalize_skill_category(old_value) == normalize_skill_category(
            new_value
        )

    if category == "education" and field_name == "degree":
        return normalize_degree_name(old_value) == normalize_degree_name(new_value)

    if category == "project" and field_name == "name":
        return normalize_project_name(old_value) == normalize_project_name(new_value)

    if field_name in ORGANIZATION_FIELDS:
        return normalize_organization_text(old_value) == normalize_organization_text(
            new_value
        )

    return normalize_value(old_value) == normalize_value(new_value)


# ============================================================
# FIELD-LEVEL COMPARISON
# ============================================================

def compare_fields(
    existing: dict[str, Any],
    extracted: dict[str, Any],
    allowed_fields: tuple[str, ...] | None = None,
    excluded_fields: frozenset[str] | set[str] | None = None,
    category: str | None = None,
) -> dict[str, list[dict[str, Any]]]:
    """Compare scalar fields safely without treating missing values as deletions.

    Buckets:
      - new:          Present in resume, missing in existing Master Profile.
      - changed:      Present in both, and normalized values differ.
      - unchanged:    Present in both, and normalized values match.
      - not_found:    Present in existing Master Profile, missing in resume
                      (preserved — never delete automatically).
      - not_provided: Missing/null/empty/omitted in BOTH Master Profile and resume.
    """
    excluded = set(excluded_fields or ())

    if allowed_fields is not None:
        fields_to_compare = [f for f in allowed_fields if f not in excluded]
    else:
        ordered_keys = list(existing.keys()) + [
            key for key in extracted.keys() if key not in existing
        ]
        fields_to_compare = [f for f in ordered_keys if f not in excluded]

    result: dict[str, list[dict[str, Any]]] = {
        "new": [],
        "changed": [],
        "unchanged": [],
        "not_found": [],
        "not_provided": [],
    }

    for field in fields_to_compare:
        existing_missing = classify_missing_reason(existing, field)
        extracted_missing = classify_missing_reason(extracted, field)

        old_value = to_json_safe(existing.get(field))
        new_value = to_json_safe(extracted.get(field))

        # Resume omitted this field or gave null/empty: do not overwrite existing data.
        if extracted_missing is not None:
            if existing_missing is None:
                result["not_found"].append({
                    "field": field,
                    "existing_value": old_value,
                    "reason": extracted_missing,
                    "status": "preserved_existing",
                })
            else:
                result["not_provided"].append({
                    "field": field,
                    "existing_value": old_value,
                    "reason": extracted_missing,
                    "status": "missing_in_both",
                })
            continue

        # Resume provides a value, Master Profile currently lacks it.
        if existing_missing is not None:
            result["new"].append({
                "field": field,
                "old_value": old_value,
                "new_value": new_value,
            })
            continue

        # Both sides provide substantive values.
        if values_are_equal(old_value, new_value, field_name=field, category=category):
            result["unchanged"].append({
                "field": field,
                "value": old_value,
                "extracted_value": new_value,
            })
        else:
            result["changed"].append({
                "field": field,
                "old_value": old_value,
                "new_value": new_value,
            })

    return result


# ============================================================
# INTRA-RESUME SKILL DEDUPLICATION
# ============================================================

def deduplicate_extracted_skills(
    extracted_skills: list[dict[str, Any]],
) -> list[dict[str, Any]]:
    """Collapse alias-equivalent duplicate skills inside one extracted resume.

    Preserves the first occurrence and fills only missing fields from later
    duplicate entries so no non-null information is lost or overwritten.
    """
    deduplicated: list[dict[str, Any]] = []
    index_by_key: dict[str, int] = {}

    for raw_skill in extracted_skills:
        skill = to_json_safe(raw_skill)
        key = normalize_skill_name(skill.get("name"))

        if key is None:
            deduplicated.append(skill)
            continue

        if key not in index_by_key:
            index_by_key[key] = len(deduplicated)
            deduplicated.append(skill)
            continue

        target = deduplicated[index_by_key[key]]
        for field in SKILL_FIELDS:
            if (
                classify_missing_reason(target, field) is not None
                and classify_missing_reason(skill, field) is None
            ):
                target[field] = skill[field]

    return deduplicated


# ============================================================
# MATCH METADATA & AMBIGUITY RESOLUTION HELPERS
# ============================================================

def _unmatched_info() -> dict[str, Any]:
    return {
        "strategy": "unmatched",
        "confidence": 0.0,
        "confidence_type": "none",
        "matched_fields": [],
    }


def _ambiguous_info(candidate_indices: list[int]) -> dict[str, Any]:
    return {
        "strategy": "ambiguous_multiple_candidates",
        "confidence": 0.0,
        "confidence_type": "none",
        "matched_fields": [],
        "ambiguous_candidate_indices": candidate_indices,
    }


def _matched_info(
    strategy: str,
    matched_fields: list[str],
    confidence_type: str = "deterministic_exact_key",
) -> dict[str, Any]:
    """Build match metadata for deterministic rule-based matches.

    `confidence` is set to `DETERMINISTIC_MATCH_CONFIDENCE` (1.0) strictly to
    indicate an unambiguous deterministic exact-key or alias-key match — it is
    NOT an AI-generated semantic confidence score.
    """
    return {
        "strategy": strategy,
        "confidence": DETERMINISTIC_MATCH_CONFIDENCE,
        "confidence_type": confidence_type,
        "matched_fields": matched_fields,
    }


def _resolve_best_candidate(
    candidates: list[tuple[int, int, dict[str, Any]]],
) -> MatchResult:
    """Select the unique top-scoring candidate, or refuse when tied.

    Each tuple is `(score, existing_index, match_info)`. If multiple existing
    records tie for the highest score, returns unmatched with ambiguity metadata
    to avoid creating a false match.
    """
    if not candidates:
        return None, _unmatched_info()

    candidates.sort(key=lambda item: item[0], reverse=True)
    top_score = candidates[0][0]
    tied = [item for item in candidates if item[0] == top_score]

    if len(tied) > 1:
        return None, _ambiguous_info([index for _, index, _ in tied])

    _, best_index, best_info = tied[0]
    return best_index, best_info


def _date_ranges_disjoint(existing: dict[str, Any], extracted: dict[str, Any]) -> bool:
    """Return True if two employment date ranges clearly do not overlap."""
    old_start = _parse_iso_date(existing.get("start_date"))
    old_end = _parse_iso_date(existing.get("end_date"))
    new_start = _parse_iso_date(extracted.get("start_date"))
    new_end = _parse_iso_date(extracted.get("end_date"))

    if old_start and new_end and new_end < old_start:
        return True
    if new_start and old_end and old_end < new_start:
        return True
    return False


# ============================================================
# DETERMINISTIC RECORD MATCHERS (PHASE 1)
# ============================================================

def find_education_match(
    extracted: dict[str, Any],
    existing_records: list[dict[str, Any]],
    matched_indices: set[int],
) -> MatchResult:
    """Match education records deterministically on degree and institution.

    Missing `specialization` (or missing `university`/`start_year`/`end_year`)
    does not automatically reject a match when `degree` and `institution` match
    and no identifying fields conflict; omitted fields are preserved in
    `not_provided_fields`. Tied candidates are left unmatched conservatively.
    """
    ext_degree = normalize_degree_name(extracted.get("degree"))
    ext_spec = normalize_value(extracted.get("specialization"))
    ext_inst = normalize_organization_text(extracted.get("institution"))

    if ext_degree is None or ext_inst is None:
        return None, _unmatched_info()

    ext_start = to_finite_decimal(extracted.get("start_year"))
    ext_end = to_finite_decimal(extracted.get("end_year"))

    candidates: list[tuple[int, int, dict[str, Any]]] = []

    for index, existing in enumerate(existing_records):
        if index in matched_indices:
            continue

        old_degree = normalize_degree_name(existing.get("degree"))
        old_spec = normalize_value(existing.get("specialization"))
        old_inst = normalize_organization_text(existing.get("institution"))

        if old_degree != ext_degree or old_inst != ext_inst:
            continue

        old_start = to_finite_decimal(existing.get("start_year"))
        old_end = to_finite_decimal(existing.get("end_year"))

        # Hard conflict: both specify different specializations.
        both_spec_match = False
        if old_spec is not None and ext_spec is not None:
            if old_spec != ext_spec:
                continue
            both_spec_match = True

        # Hard conflict: both specify different start years (distinct enrollments).
        both_start_match = False
        if old_start is not None and ext_start is not None:
            if old_start != ext_start:
                continue
            both_start_match = True

        # Hard conflict on end_year unless both specialization and start_year
        # confirm the same degree (allows updating an expected graduation year).
        if old_end is not None and ext_end is not None and old_end != ext_end:
            if not (both_spec_match and both_start_match):
                continue

        matched_fields = ["degree", "institution"]
        score = 10

        if both_spec_match:
            score += 6
            matched_fields.append("specialization")
            strategy = "exact_degree_specialization_institution"
        elif old_spec is not None and ext_spec is None:
            strategy = "exact_degree_and_institution_specialization_missing"
        elif old_spec is None and ext_spec is not None:
            strategy = "exact_degree_and_institution_existing_specialization_missing"
        else:
            strategy = "exact_degree_and_institution"

        if both_start_match:
            score += 2
            matched_fields.append("start_year")

        if old_end is not None and ext_end is not None and old_end == ext_end:
            score += 2
            matched_fields.append("end_year")

        if (
            classify_missing_reason(existing, "university") is None
            and classify_missing_reason(extracted, "university") is None
            and values_are_equal(
                existing.get("university"), extracted.get("university"), "university"
            )
        ):
            score += 1
            matched_fields.append("university")

        candidates.append((
            score,
            index,
            _matched_info(
                strategy=strategy,
                matched_fields=matched_fields,
                confidence_type="deterministic_exact_key",
            ),
        ))

    return _resolve_best_candidate(candidates)


def find_experience_match(
    extracted: dict[str, Any],
    existing_records: list[dict[str, Any]],
    matched_indices: set[int],
) -> MatchResult:
    """Match employment records on job_title and company conservatively.

    Missing `employment_type`, `location`, dates, `description`, or
    `technologies` do not prevent matching. Disjoint date ranges or conflicting
    normalized `employment_type` values prevent false merging, and tied
    candidates are left unmatched.
    """
    ext_title = normalize_value(extracted.get("job_title"))
    ext_company = normalize_organization_text(extracted.get("company"))

    if ext_title is None or ext_company is None:
        return None, _unmatched_info()

    ext_emp_type = normalize_employment_type(extracted.get("employment_type"))

    candidates: list[tuple[int, int, dict[str, Any]]] = []

    for index, existing in enumerate(existing_records):
        if index in matched_indices:
            continue

        old_title = normalize_value(existing.get("job_title"))
        old_company = normalize_organization_text(existing.get("company"))

        if old_title != ext_title or old_company != ext_company:
            continue

        # Clearly non-overlapping stints represent separate employment records.
        if _date_ranges_disjoint(existing, extracted):
            continue

        # Avoid merging distinct role types (e.g., Internship vs Full-time)
        # when both records explicitly specify employment_type.
        old_emp_type = normalize_employment_type(existing.get("employment_type"))
        if (
            old_emp_type is not None
            and ext_emp_type is not None
            and old_emp_type != ext_emp_type
        ):
            continue

        matched_fields = ["job_title", "company"]
        score = 10

        for bonus_field, points in (
            ("start_date", 3),
            ("end_date", 2),
            ("location", 1),
            ("employment_type", 1),
        ):
            if (
                classify_missing_reason(existing, bonus_field) is None
                and classify_missing_reason(extracted, bonus_field) is None
                and values_are_equal(
                    existing.get(bonus_field), extracted.get(bonus_field), bonus_field
                )
            ):
                score += points
                matched_fields.append(bonus_field)

        candidates.append((
            score,
            index,
            _matched_info(
                strategy="exact_title_and_company",
                matched_fields=matched_fields,
                confidence_type="deterministic_exact_key",
            ),
        ))

    return _resolve_best_candidate(candidates)


def find_exact_project_match(
    extracted: dict[str, Any],
    existing_records: list[dict[str, Any]],
    matched_indices: set[int],
) -> MatchResult:
    """Phase 1 deterministic project matcher (exact normalized name, or github_url
    fallback when `name` is missing in the extracted resume).

    Missing descriptive/optional fields never prevent matching. Duplicate
    candidates are disambiguated using matching secondary fields and left
    unmatched if still tied.

    Phase 2 Extension Seam:
    A semantic matcher (embeddings + Groq verification) can implement the exact
    same RecordMatcher signature and be passed via `project_matcher` into
    `compare_resume_with_master_profile` without changing field diffing or summaries.
    """
    ext_name = normalize_project_name(extracted.get("name"))
    ext_github = normalize_url(extracted.get("github_url"))

    candidates: list[tuple[int, int, dict[str, Any]]] = []

    if ext_name is not None:
        for index, existing in enumerate(existing_records):
            if index in matched_indices:
                continue

            old_name = normalize_project_name(existing.get("name"))
            if old_name is None or old_name != ext_name:
                continue

            matched_fields = ["name"]
            score = 10

            for bonus_field, points in (
                ("github_url", 3),
                ("live_url", 2),
                ("start_date", 1),
                ("category", 1),
                ("technologies", 1),
            ):
                if (
                    classify_missing_reason(existing, bonus_field) is None
                    and classify_missing_reason(extracted, bonus_field) is None
                    and values_are_equal(
                        existing.get(bonus_field),
                        extracted.get(bonus_field),
                        bonus_field,
                    )
                ):
                    score += points
                    matched_fields.append(bonus_field)

            candidates.append((
                score,
                index,
                _matched_info(
                    strategy="exact_normalized_name",
                    matched_fields=matched_fields,
                    confidence_type="deterministic_exact_key",
                ),
            ))

        return _resolve_best_candidate(candidates)

    # Conservative fallback: if the extracted project lacks a name, match only
    # on an exact, unambiguous normalized GitHub repository URL.
    if ext_github is not None:
        for index, existing in enumerate(existing_records):
            if index in matched_indices:
                continue

            old_github = normalize_url(existing.get("github_url"))
            if old_github is not None and old_github == ext_github:
                candidates.append((
                    10,
                    index,
                    _matched_info(
                        strategy="exact_github_url_name_missing",
                        matched_fields=["github_url"],
                        confidence_type="deterministic_exact_key",
                    ),
                ))

        return _resolve_best_candidate(candidates)

    return None, _unmatched_info()


def find_skill_match(
    extracted: dict[str, Any],
    existing_records: list[dict[str, Any]],
    matched_indices: set[int],
) -> MatchResult:
    """Match skills by normalized name and safe alias map.

    Missing `category`, `proficiency`, or `years_of_experience` do not prevent
    matching. If duplicate existing entries normalize to the same skill, exact
    raw text and category break ties; remaining ties stay unmatched.
    """
    ext_raw = extracted.get("name")
    ext_norm = normalize_skill_name(ext_raw)
    if ext_norm is None:
        return None, _unmatched_info()

    candidates: list[tuple[int, int, dict[str, Any]]] = []

    for index, existing in enumerate(existing_records):
        if index in matched_indices:
            continue

        old_raw = existing.get("name")
        old_norm = normalize_skill_name(old_raw)
        if old_norm is None or old_norm != ext_norm:
            continue

        exact_same_text = normalize_value(old_raw) == normalize_value(ext_raw)
        score = 12 if exact_same_text else 10
        matched_fields = ["name"]

        if (
            classify_missing_reason(existing, "category") is None
            and classify_missing_reason(extracted, "category") is None
            and values_are_equal(
                existing.get("category"), extracted.get("category"), "category", "skill"
            )
        ):
            score += 1
            matched_fields.append("category")

        candidates.append((
            score,
            index,
            _matched_info(
                strategy=(
                    "exact_normalized_name"
                    if exact_same_text
                    else "normalized_skill_alias"
                ),
                matched_fields=matched_fields,
                confidence_type=(
                    "deterministic_exact_key"
                    if exact_same_text
                    else "deterministic_alias_key"
                ),
            ),
        ))

    return _resolve_best_candidate(candidates)


def find_certification_match(
    extracted: dict[str, Any],
    existing_records: list[dict[str, Any]],
    matched_indices: set[int],
) -> MatchResult:
    """Match certifications conservatively while tolerating missing optional fields.

    Supported deterministic anchors (strongest to weakest):
      1. exact name + exact organization
      2. exact name + exact credential_id
      3. exact credential_id + exact organization (when name is missing on one side)
      4. exact name alone when organization is missing on at least one side and
         neither credential_id nor issue_date conflicts.

    Conflicting credential_ids, conflicting organizations (without matching
    credential_id), or tied candidates are left unmatched to prevent false merges.
    """
    ext_name = normalize_value(extracted.get("name"))
    ext_org = normalize_organization_text(extracted.get("organization"))
    ext_cred_id = extracted.get("credential_id")
    ext_has_cred_id = classify_missing_reason(extracted, "credential_id") is None
    ext_issue_date = _parse_iso_date(extracted.get("issue_date"))

    if ext_name is None and not (ext_has_cred_id and ext_org is not None):
        return None, _unmatched_info()

    candidates: list[tuple[int, int, dict[str, Any]]] = []

    for index, existing in enumerate(existing_records):
        if index in matched_indices:
            continue

        old_name = normalize_value(existing.get("name"))
        old_org = normalize_organization_text(existing.get("organization"))
        old_cred_id = existing.get("credential_id")
        old_has_cred_id = classify_missing_reason(existing, "credential_id") is None
        old_issue_date = _parse_iso_date(existing.get("issue_date"))

        names_match = old_name is not None and ext_name is not None and old_name == ext_name
        orgs_match = old_org is not None and ext_org is not None and old_org == ext_org
        cred_ids_match = (
            old_has_cred_id
            and ext_has_cred_id
            and values_are_equal(old_cred_id, ext_cred_id, "credential_id")
        )
        cred_ids_conflict = old_has_cred_id and ext_has_cred_id and not cred_ids_match

        if cred_ids_conflict:
            continue

        # Reject if both provide different names.
        if old_name is not None and ext_name is not None and not names_match:
            continue

        # Reject if both provide different organizations without matching credential_id.
        if old_org is not None and ext_org is not None and not orgs_match and not cred_ids_match:
            continue

        if names_match and orgs_match:
            score = 12
            matched_fields = ["name", "organization"]
            strategy = "exact_name_and_organization"
        elif names_match and cred_ids_match:
            score = 10
            matched_fields = ["name", "credential_id"]
            strategy = "exact_name_and_credential_id"
        elif cred_ids_match and orgs_match and (old_name is None or ext_name is None):
            score = 9
            matched_fields = ["credential_id", "organization"]
            strategy = "exact_credential_id_and_organization"
        elif names_match:
            # Missing organization on at least one side: block match if issue_date conflicts.
            if (
                old_issue_date is not None
                and ext_issue_date is not None
                and old_issue_date != ext_issue_date
            ):
                continue
            score = 5
            matched_fields = ["name"]
            strategy = (
                "exact_name_without_organization"
                if old_org is None and ext_org is None
                else "exact_name_organization_missing"
            )
        else:
            continue

        if cred_ids_match and "credential_id" not in matched_fields:
            score += 3
            matched_fields.append("credential_id")

        if (
            old_issue_date is not None
            and ext_issue_date is not None
            and old_issue_date == ext_issue_date
        ):
            score += 1
            matched_fields.append("issue_date")

        candidates.append((
            score,
            index,
            _matched_info(
                strategy=strategy,
                matched_fields=matched_fields,
                confidence_type="deterministic_exact_key",
            ),
        ))

    return _resolve_best_candidate(candidates)


# ============================================================
# GENERIC COLLECTION COMPARISON ENGINE
# ============================================================

# def match_records(
#     existing_records: list[dict[str, Any]],
#     extracted_records: list[dict[str, Any]],
#     allowed_fields: tuple[str, ...],
#     category: str,
#     matcher: RecordMatcher,
# ) -> dict[str, list[dict[str, Any]]]:
#     """Compare existing Master Profile records against extracted records.

#     Unmatched existing records are placed in `not_found` with status
#     `preserved_not_found` and are never deleted.
#     """
#     result: dict[str, list[dict[str, Any]]] = {
#         "new": [],
#         "changed": [],
#         "unchanged": [],
#         "not_found": [],
#     }

#     matched_existing_indices: set[int] = set()

#     for extracted in extracted_records:
#         matched_index, match_info = matcher(
#             extracted,
#             existing_records,
#             matched_existing_indices,
#         )

#         if matched_index is None:
#             result["new"].append({
#                 "category": category,
#                 "data": to_json_safe(extracted),
#                 "match_info": match_info,
#             })
#             continue

#         matched_existing_indices.add(matched_index)
#         existing = existing_records[matched_index]

#         field_comparison = compare_fields(
#             existing=existing,
#             extracted=extracted,
#             allowed_fields=allowed_fields,
#             category=category,
#         )

#         # Preserve schema field order inside not_provided_fields.
#         preserved_lookup = {
#             item["field"]: item for item in field_comparison["not_found"]
#         }
#         missing_both_lookup = {
#             item["field"]: item for item in field_comparison["not_provided"]
#         }
#         not_provided_fields = [
#             preserved_lookup[field]
#             if field in preserved_lookup
#             else missing_both_lookup[field]
#             for field in allowed_fields
#             if field in preserved_lookup or field in missing_both_lookup
#         ]

#         entry = {
#             "category": category,
#             "match_info": match_info,
#             "existing": to_json_safe(existing),
#             "extracted": to_json_safe(extracted),
#             "field_changes": field_comparison["changed"],
#             "new_fields": field_comparison["new"],
#             "unchanged_fields": field_comparison["unchanged"],
#             "not_provided_fields": not_provided_fields,
#         }

#         # Only actual new or changed values classify a matched record as changed.
#         # Null/omitted/empty extracted fields do not mark a record as changed.
#         if field_comparison["changed"] or field_comparison["new"]:
#             result["changed"].append(entry)
#         else:
#             result["unchanged"].append(entry)

#     # Existing records absent from this resume must be preserved.
#     for index, existing in enumerate(existing_records):
#         if index not in matched_existing_indices:
#             result["not_found"].append({
#                 "category": category,
#                 "existing": to_json_safe(existing),
#                 "status": "preserved_not_found",
#             })

#     return result

def match_records(
    existing_records: list[dict[str, Any]],
    extracted_records: list[dict[str, Any]],
    allowed_fields: tuple[str, ...],
    category: str,
    matcher: RecordMatcher,
    semantic_matcher: SemanticMatcher | None = None,
    semantic_section: str | None = None,
) -> dict[str, list[dict[str, Any]]]:
    """Compare existing Master Profile records against extracted records.

    Matching order:
    1. Deterministic Python matching.
    2. AI semantic matching for unmatched records.
    3. Only high-confidence AI matches are automatically confirmed.

    Unmatched existing records are preserved and never deleted.
    """

    result: dict[str, list[dict[str, Any]]] = {
        "new": [],
        "changed": [],
        "unchanged": [],
        "not_found": [],
    }

    if semantic_matcher is not None:
        result["semantic_match_suggestions"] = []

    matched_existing_indices: set[int] = set()

    # Store deterministic matches without immediately classifying
    # unmatched extracted records as new.
    assignments: dict[int, tuple[int, dict[str, Any]]] = {}
    unmatched_match_info: dict[int, dict[str, Any]] = {}

    # --------------------------------------------------------
    # STEP 1: DETERMINISTIC PYTHON MATCHING
    # --------------------------------------------------------

    for extracted_index, extracted in enumerate(extracted_records):

        matched_index, match_info = matcher(
            extracted,
            existing_records,
            matched_existing_indices,
        )

        if matched_index is None:
            unmatched_match_info[extracted_index] = match_info
            continue

        matched_existing_indices.add(matched_index)

        assignments[extracted_index] = (
            matched_index,
            match_info,
        )

    # --------------------------------------------------------
    # STEP 2: AI SEMANTIC MATCHING FOR UNMATCHED RECORDS
    # --------------------------------------------------------

    semantic_decisions: dict[int, Any] = {}

    if semantic_matcher is not None and semantic_section is not None:

        unmatched_extracted = [
            {
                "index": index,
                "data": to_json_safe(extracted_records[index]),
            }
            for index in unmatched_match_info
        ]

        unmatched_existing = [
            {
                "index": index,
                "data": to_json_safe(existing),
            }
            for index, existing in enumerate(existing_records)
            if index not in matched_existing_indices
        ]

        if unmatched_extracted and unmatched_existing:

            ai_response = semantic_matcher(
                semantic_section,
                unmatched_extracted,
                unmatched_existing,
                None,
            )

            ai_assigned_existing_indices: set[int] = set()

            for decision in ai_response.matches:

                extracted_index = decision.extracted_record_index
                existing_index = decision.existing_record_index

                semantic_decisions[extracted_index] = decision

                # Only high-confidence AI decisions can become matches.
                if (
                    decision.is_match
                    and decision.confidence_level == "high"
                    and decision.recommendation == "recommended_match"
                    and existing_index is not None
                    and existing_index not in matched_existing_indices
                    and existing_index not in ai_assigned_existing_indices
                    and existing_index in {
                        item["index"] for item in unmatched_existing
                    }
                ):

                    match_info = {
                        "strategy": "ai_semantic_match",
                        "confidence": decision.confidence,
                        "confidence_type": "ai_semantic",
                        "confidence_level": decision.confidence_level,
                        "matched_fields": decision.matched_fields,
                        "conflicting_fields": decision.conflicting_fields,
                        "match_reason": decision.match_reason,
                        "recommendation": decision.recommendation,
                    }

                    assignments[extracted_index] = (
                        existing_index,
                        match_info,
                    )

                    matched_existing_indices.add(existing_index)
                    ai_assigned_existing_indices.add(existing_index)

                # Medium-confidence decisions require user review.
                elif (
                    decision.confidence_level == "medium"
                    and decision.recommendation == "needs_user_review"
                    and existing_index is not None
                    and existing_index not in matched_existing_indices
                ):

                    result["semantic_match_suggestions"].append(
                        decision.model_dump(mode="json")
                    )

    # --------------------------------------------------------
    # STEP 3: BUILD FINAL COMPARISON RESULTS
    # --------------------------------------------------------

    for extracted_index, extracted in enumerate(extracted_records):

        # Records without a confirmed match remain new.
        if extracted_index not in assignments:

            entry = {
                "category": category,
                "data": to_json_safe(extracted),
                "match_info": unmatched_match_info.get(
                    extracted_index,
                    _unmatched_info(),
                ),
            }

            # decision = semantic_decisions.get(extracted_index)

            # if decision is not None:
            #     entry["semantic_match"] = decision.model_dump(
            #         mode="json"
            #     )

            result["new"].append(entry)
            continue

        matched_index, match_info = assignments[extracted_index]

        existing = existing_records[matched_index]

        # Run the existing field-level comparison.
        field_comparison = compare_fields(
            existing=existing,
            extracted=extracted,
            allowed_fields=allowed_fields,
            category=category,
        )

        # Preserve schema field order inside not_provided_fields.
        preserved_lookup = {
            item["field"]: item
            for item in field_comparison["not_found"]
        }

        missing_both_lookup = {
            item["field"]: item
            for item in field_comparison["not_provided"]
        }

        not_provided_fields = [
            preserved_lookup[field]
            if field in preserved_lookup
            else missing_both_lookup[field]
            for field in allowed_fields
            if (
                field in preserved_lookup
                or field in missing_both_lookup
            )
        ]

        entry = {
            "category": category,
            "match_info": match_info,
            "existing": to_json_safe(existing),
            "extracted": to_json_safe(extracted),
            "field_changes": field_comparison["changed"],
            "new_fields": field_comparison["new"],
            "unchanged_fields": field_comparison["unchanged"],
            "not_provided_fields": not_provided_fields,
        }

        if field_comparison["changed"] or field_comparison["new"]:
            result["changed"].append(entry)
        else:
            result["unchanged"].append(entry)

    # --------------------------------------------------------
    # STEP 4: PRESERVE EXISTING UNMATCHED RECORDS
    # --------------------------------------------------------

    for index, existing in enumerate(existing_records):

        if index not in matched_existing_indices:

            result["not_found"].append({
                "category": category,
                "existing": to_json_safe(existing),
                "status": "preserved_not_found",
            })

    return result

# ============================================================
# CATEGORY WRAPPERS & SUMMARY BUILDER
# ============================================================

# def compare_projects(
#     existing_projects: list[dict[str, Any]],
#     extracted_projects: list[dict[str, Any]],
#     matcher: RecordMatcher | None = None,
# ) -> dict[str, list[dict[str, Any]]]:
#     """Compare projects using exact normalized-name matching (Phase 1 default).

#     Pass a custom `matcher` in Phase 2 (e.g., embeddings + Groq verification)
#     to enable semantic matching without changing downstream diff logic.
#     """
#     return match_records(
#         existing_records=existing_projects,
#         extracted_records=extracted_projects,
#         allowed_fields=PROJECT_FIELDS,
#         category="project",
#         matcher=matcher or find_exact_project_match,
#     )

def compare_projects(
    existing_projects: list[dict[str, Any]],
    extracted_projects: list[dict[str, Any]],
    matcher: RecordMatcher | None = None,
    semantic_matcher: SemanticMatcher | None = None,
) -> dict[str, list[dict[str, Any]]]:
    """Compare projects using deterministic and optional AI semantic matching."""

    return match_records(
        existing_records=existing_projects,
        extracted_records=extracted_projects,
        allowed_fields=PROJECT_FIELDS,
        category="project",
        matcher=matcher or find_exact_project_match,
        semantic_matcher=semantic_matcher,
        semantic_section="projects",
    )

def _count_matched_record_fields(
    section: dict[str, list[dict[str, Any]]],
) -> dict[str, int]:
    """Aggregate field-level counts strictly across matched collection records.

    Separates `not_provided_fields` by status:
      - `"preserved_existing"` -> `not_found` (present in Master Profile, absent in resume)
      - `"missing_in_both"`    -> `not_provided` (absent in both Master Profile and resume)
    Unmatched `new` and `not_found` records are excluded because they have no
    paired counterpart record.
    """
    counts = {
        "new": 0,
        "changed": 0,
        "unchanged": 0,
        "not_found": 0,
        "not_provided": 0,
    }

    for bucket in ("changed", "unchanged"):
        for record in section.get(bucket, []):
            counts["new"] += len(record.get("new_fields", []))
            counts["changed"] += len(record.get("field_changes", []))
            counts["unchanged"] += len(record.get("unchanged_fields", []))
            for item in record.get("not_provided_fields", []):
                if item.get("status") == "preserved_existing":
                    counts["not_found"] += 1
                else:
                    counts["not_provided"] += 1

    return counts


def build_summary(comparison: dict[str, Any]) -> dict[str, Any]:
    """Build separated field-level and record-level summary counts.

    Counting logic:
      - `summary["profile"]` (FIELD-LEVEL counts across `PROFILE_FIELDS`):
          * `new`:          present in resume, missing in Master Profile.
          * `changed`:      present in both, normalized values differ.
          * `unchanged`:    present in both, normalized values match.
          * `not_found`:    present in Master Profile, missing in resume (preserved).
          * `not_provided`: missing/null/empty/omitted in BOTH Master Profile and resume.
        Total equals len(PROFILE_FIELDS) (7).

      - `summary["education" | "experience" | "projects" | "skills" | "certifications"]`
        (COLLECTION RECORD-LEVEL counts — distinct from field counts):
          * `new`:       extracted records without an unambiguous existing match.
          * `changed`:   matched records with >= 1 field in `new_fields` or `field_changes`.
          * `unchanged`: matched records with zero `new_fields` and zero `field_changes`.
          * `not_found`: existing records absent from this resume (preserved; never deleted).

      - `summary["collection_field_counts"]` (FIELD-LEVEL counts strictly across
        matched records inside each collection, kept separate from record counts).

      - `summary["counting_basis"]`: documents units and match-confidence semantics.
    """
    profile_section = comparison.get("profile", {})

    summary: dict[str, Any] = {
        "profile": {
            "new": len(profile_section.get("new", [])),
            "changed": len(profile_section.get("changed", [])),
            "unchanged": len(profile_section.get("unchanged", [])),
            "not_found": len(profile_section.get("not_found", [])),
            "not_provided": len(profile_section.get("not_provided", [])),
        },
    }

    collection_field_counts: dict[str, dict[str, int]] = {}

    for category in COLLECTION_CATEGORIES:
        section = comparison.get(category, {})
        summary[category] = {
            "new": len(section.get("new", [])),
            "changed": len(section.get("changed", [])),
            "unchanged": len(section.get("unchanged", [])),
            "not_found": len(section.get("not_found", [])),
        }
        collection_field_counts[category] = _count_matched_record_fields(section)

    summary["collection_field_counts"] = collection_field_counts
    summary["counting_basis"] = {
        "profile": "field_level",
        "education": "record_level",
        "experience": "record_level",
        "projects": "record_level",
        "skills": "record_level",
        "certifications": "record_level",
        "collection_field_counts": "field_level_across_matched_records_only",
        "not_found_meaning": (
            "Present in Master Profile, absent from resume; preserved and never deleted."
        ),
        "not_provided_meaning": (
            "Missing, null, empty, or omitted in both Master Profile and resume."
        ),
        "confidence_meaning": (
            "confidence=1.0 indicates an unambiguous deterministic exact-key or "
            "alias-key match — not an AI-generated semantic confidence score."
        ),
    }

    return summary


# ============================================================
# PUBLIC ORCHESTRATOR
# ============================================================

# def compare_resume_with_master_profile(
#     extracted_data: dict[str, Any],
#     master_profile: dict[str, Any] | None = None,
#     project_matcher: RecordMatcher | None = None,
# ) -> dict[str, Any]:
#     """Compare AI-extracted resume data against an existing Master Profile.

#     Read-only pure comparison:
#       - Does not write to PostgreSQL or modify Master Profile.
#       - Does not mutate `extracted_data` or `master_profile`.
#       - Returns strictly JSON-serializable structures.
#     """
#     if not isinstance(extracted_data, dict):
#         raise TypeError(
#             f"Expected 'extracted_data' to be a dict, got {type(extracted_data).__name__}."
#         )

#     if master_profile is None:
#         master_profile = load_master_profile()

#     if not isinstance(master_profile, dict):
#         raise TypeError(
#             f"Expected 'master_profile' to be a dict, got {type(master_profile).__name__}."
#         )

#     existing_profile = _extract_dict_section(master_profile, "profile")
#     extracted_profile = _extract_dict_section(extracted_data, "profile")

#     existing_education = _extract_record_list(master_profile, "education")
#     extracted_education = _extract_record_list(extracted_data, "education")

#     existing_experience = _extract_record_list(master_profile, "experience")
#     extracted_experience = _extract_record_list(extracted_data, "experience")

#     existing_projects = _extract_record_list(master_profile, "projects")
#     extracted_projects = _extract_record_list(extracted_data, "projects")

#     existing_skills = _extract_record_list(master_profile, "skills")
#     extracted_skills = deduplicate_extracted_skills(
#         _extract_record_list(extracted_data, "skills")
#     )

#     existing_certifications = _extract_record_list(master_profile, "certifications")
#     extracted_certifications = _extract_record_list(extracted_data, "certifications")

#     result: dict[str, Any] = {
#         "profile": compare_fields(
#             existing=existing_profile,
#             extracted=extracted_profile,
#             allowed_fields=PROFILE_FIELDS,
#             excluded_fields=PROFILE_EXCLUDED_FIELDS,
#             category="profile",
#         ),
#         "education": match_records(
#             existing_records=existing_education,
#             extracted_records=extracted_education,
#             allowed_fields=EDUCATION_FIELDS,
#             category="education",
#             matcher=find_education_match,
#         ),
#         "experience": match_records(
#             existing_records=existing_experience,
#             extracted_records=extracted_experience,
#             allowed_fields=EXPERIENCE_FIELDS,
#             category="experience",
#             matcher=find_experience_match,
#         ),
#         "projects": compare_projects(
#             existing_projects=existing_projects,
#             extracted_projects=extracted_projects,
#             matcher=project_matcher,
#         ),
#         "skills": match_records(
#             existing_records=existing_skills,
#             extracted_records=extracted_skills,
#             allowed_fields=SKILL_FIELDS,
#             category="skill",
#             matcher=find_skill_match,
#         ),
#         "certifications": match_records(
#             existing_records=existing_certifications,
#             extracted_records=extracted_certifications,
#             allowed_fields=CERTIFICATION_FIELDS,
#             category="certification",
#             matcher=find_certification_match,
#         ),
#     }

#     result["summary"] = build_summary(result)
#     return result

def compare_resume_with_master_profile(
    extracted_data: dict[str, Any],
    master_profile: dict[str, Any] | None = None,
    project_matcher: RecordMatcher | None = None,
) -> dict[str, Any]:
    """Compare AI-extracted resume data against an existing Master Profile.

    Read-only pure comparison:
      - Does not write to PostgreSQL or modify Master Profile.
      - Does not mutate extracted_data or master_profile.
      - Uses deterministic matching first, followed by AI semantic matching.
      - Returns strictly JSON-serializable structures.
    """

    if not isinstance(extracted_data, dict):
        raise TypeError(
            f"Expected 'extracted_data' to be a dict, got {type(extracted_data).__name__}."
        )

    if master_profile is None:
        master_profile = load_master_profile()

    if not isinstance(master_profile, dict):
        raise TypeError(
            f"Expected 'master_profile' to be a dict, got {type(master_profile).__name__}."
        )

    existing_profile = _extract_dict_section(master_profile, "profile")
    extracted_profile = _extract_dict_section(extracted_data, "profile")

    existing_education = _extract_record_list(master_profile, "education")
    extracted_education = _extract_record_list(extracted_data, "education")

    existing_experience = _extract_record_list(master_profile, "experience")
    extracted_experience = _extract_record_list(extracted_data, "experience")

    existing_projects = _extract_record_list(master_profile, "projects")
    extracted_projects = _extract_record_list(extracted_data, "projects")

    existing_skills = _extract_record_list(master_profile, "skills")
    extracted_skills = deduplicate_extracted_skills(
        _extract_record_list(extracted_data, "skills")
    )

    existing_certifications = _extract_record_list(master_profile, "certifications")
    extracted_certifications = _extract_record_list(extracted_data, "certifications")

    # Shared AI semantic matcher.
    semantic_matcher = find_semantic_matches

    result: dict[str, Any] = {
        "profile": compare_fields(
            existing=existing_profile,
            extracted=extracted_profile,
            allowed_fields=PROFILE_FIELDS,
            excluded_fields=PROFILE_EXCLUDED_FIELDS,
            category="profile",
        ),

        "education": match_records(
            existing_records=existing_education,
            extracted_records=extracted_education,
            allowed_fields=EDUCATION_FIELDS,
            category="education",
            matcher=find_education_match,
            semantic_matcher=semantic_matcher,
            semantic_section="education",
        ),

        "experience": match_records(
            existing_records=existing_experience,
            extracted_records=extracted_experience,
            allowed_fields=EXPERIENCE_FIELDS,
            category="experience",
            matcher=find_experience_match,
            semantic_matcher=semantic_matcher,
            semantic_section="experience",
        ),

        "projects": compare_projects(
            existing_projects=existing_projects,
            extracted_projects=extracted_projects,
            matcher=project_matcher,
            semantic_matcher=semantic_matcher,
        ),

        "skills": match_records(
            existing_records=existing_skills,
            extracted_records=extracted_skills,
            allowed_fields=SKILL_FIELDS,
            category="skill",
            matcher=find_skill_match,
            semantic_matcher=semantic_matcher,
            semantic_section="skills",
        ),

        "certifications": match_records(
            existing_records=existing_certifications,
            extracted_records=extracted_certifications,
            allowed_fields=CERTIFICATION_FIELDS,
            category="certification",
            matcher=find_certification_match,
            semantic_matcher=semantic_matcher,
            semantic_section="certifications",
        ),
    }

    result["summary"] = build_summary(result)

    return result