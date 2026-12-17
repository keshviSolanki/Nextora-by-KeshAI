
from app.services.resume_comparison_service import match_records
from app.schemas.ai_semantic_matching_schema import (
    AISemanticMatchingResponse,
    AISemanticMatchItem,
)


# --------------------------------------------------
# Mock deterministic matcher
# --------------------------------------------------

def mock_deterministic_matcher(
    extracted,
    existing_records,
    matched_indices,
):
    return None, {
        "strategy": "deterministic_no_match",
        "confidence": 0.0,
    }


# --------------------------------------------------
# Mock AI semantic matcher (NO GROQ API CALL)
# --------------------------------------------------

# def mock_semantic_matcher(
#     section,
#     unmatched_extracted,
#     unmatched_existing,
#     deterministic_context=None,
# ):

#     print("\nMock AI semantic matcher called.")
#     print("Section:", section)
#     print("Unmatched extracted:", len(unmatched_extracted))
#     print("Unmatched existing:", len(unmatched_existing))

#     return AISemanticMatchingResponse(
#         section="projects",
#         matches=[
#             AISemanticMatchItem(
#                 section="projects",
#                 extracted_record_index=0,
#                 existing_record_index=0,
#                 is_match=True,
#                 confidence=0.95,
#                 confidence_level="high",
#                 match_reason="Both records describe the same project.",
#                 matched_fields=["name"],
#                 conflicting_fields=[],
#                 recommendation="recommended_match",
#             ),
#             AISemanticMatchItem(
#                 section="projects",
#                 extracted_record_index=1,
#                 existing_record_index=1,
#                 is_match=False,
#                 confidence=0.75,
#                 confidence_level="medium",
#                 match_reason="The project descriptions may refer to the same project.",
#                 matched_fields=["name"],
#                 conflicting_fields=[],
#                 recommendation="needs_user_review",
#             ),
#         ],
#     )

def mock_semantic_matcher(
    section,
    unmatched_extracted,
    unmatched_existing,
    deterministic_context=None,
):
    print("\nMock AI semantic matcher called.")
    print("Section:", section)
    print("Unmatched extracted:", len(unmatched_extracted))
    print("Unmatched existing:", len(unmatched_existing))

    matches = []

    if unmatched_extracted and unmatched_existing:
        matches.append(
            AISemanticMatchItem(
                section=section,
                extracted_record_index=unmatched_extracted[0]["index"],
                existing_record_index=unmatched_existing[0]["index"],
                is_match=True,
                confidence=0.95,
                confidence_level="high",
                match_reason=f"Mock semantic match for {section}.",
                matched_fields=[],
                conflicting_fields=[],
                recommendation="recommended_match",
            )
        )

    return AISemanticMatchingResponse(
        section=section,
        matches=matches,
    )

# --------------------------------------------------
# Integration Test
# --------------------------------------------------

# def main():

#     existing_projects = [
#         {"name": "Nextora AI"},
#         {"name": "Portfolio Website"},
#     ]

#     extracted_projects = [
#         {"name": "Nextora"},
#         {"name": "My Portfolio"},
#     ]

#     print("\n========== AI SEMANTIC INTEGRATION TEST ==========\n")

#     result = match_records(
#         existing_records=existing_projects,
#         extracted_records=extracted_projects,
#         allowed_fields=("name",),
#         category="project",
#         matcher=mock_deterministic_matcher,
#         semantic_matcher=mock_semantic_matcher,
#         semantic_section="projects",
#     )

#     # High-confidence match should be accepted.
#     assert len(result["changed"]) == 1
#     assert result["changed"][0]["match_info"]["strategy"] == "ai_semantic_match"

#     # Medium-confidence match should require user review.
#     assert len(result["semantic_match_suggestions"]) == 1

#     # Medium-confidence record must remain unmatched.
#     assert len(result["new"]) == 1

#     # Existing record must remain preserved.
#     assert len(result["not_found"]) == 1
#     assert result["not_found"][0]["status"] == "preserved_not_found"

#     print("\nAll integration assertions passed.")
#     print("\nConfirmed high-confidence matches:", len(result["changed"]))
#     print("User review suggestions:", len(result["semantic_match_suggestions"]))
#     print("Unmatched new records:", len(result["new"]))
#     print("Preserved existing records:", len(result["not_found"]))

#     print("\n========== TEST SUCCESSFUL ==========\n")


def main():

    test_sections = {
        "education": {
            "existing": [{"degree": "B.E. Information Technology"}],
            "extracted": [{"degree": "Bachelor of Engineering in IT"}],
        },
        "experience": {
            "existing": [{"company": "ABC Technologies"}],
            "extracted": [{"company": "ABC Tech"}],
        },
        "projects": {
            "existing": [{"name": "Nextora AI"}],
            "extracted": [{"name": "Nextora"}],
        },
        "skills": {
            "existing": [{"name": "React.js"}],
            "extracted": [{"name": "React"}],
        },
        "certifications": {
            "existing": [{"name": "Python Certification"}],
            "extracted": [{"name": "Python Certificate"}],
        },
    }

    print("\n========== ALL-SECTIONS SEMANTIC TEST ==========\n")

    for section, records in test_sections.items():

        print(f"\nTesting section: {section}")

        result = match_records(
            existing_records=records["existing"],
            extracted_records=records["extracted"],
            allowed_fields=tuple(records["existing"][0].keys()),
            category=section,
            matcher=mock_deterministic_matcher,
            semantic_matcher=mock_semantic_matcher,
            semantic_section=section,
        )

        assert len(result["changed"]) == 1, (
            f"{section}: Expected one confirmed match."
        )

        assert (
            result["changed"][0]["match_info"]["strategy"]
            == "ai_semantic_match"
        ), f"{section}: AI match strategy was not applied."

        assert len(result["new"]) == 0, (
            f"{section}: Unexpected unmatched extracted record."
        )

        assert len(result["not_found"]) == 0, (
            f"{section}: Unexpected preserved existing record."
        )

        print(f"{section}: PASSED")

    print("\nAll five sections passed.")
    print("\n========== TEST SUCCESSFUL ==========\n")


if __name__ == "__main__":
    main()


