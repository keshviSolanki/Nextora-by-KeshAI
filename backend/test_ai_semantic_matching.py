
from pprint import pprint

from app.services.ai_semantic_matching_service import (
    find_semantic_matches,
)


def main():

    print("\n========== GROQ SEMANTIC MATCHING TEST ==========\n")

    # Existing Master Profile records
    existing_records = [
        {
            "index": 0,
            "data": {
                "name": "Nextora AI",
                "description": "AI-powered job hunting platform",
                "technologies": ["React", "FastAPI", "PostgreSQL"],
            },
        },
        {
            "index": 1,
            "data": {
                "name": "KeshAI",
                "description": "AI-powered chatbot application",
                "technologies": ["MERN", "LangChain"],
            },
        },
    ]

    # Newly extracted resume records
    extracted_records = [
        {
            "index": 0,
            "data": {
                "name": "Nextora",
                "description": "AI-powered job search and career platform",
                "technologies": ["React", "FastAPI", "PostgreSQL"],
            },
        },
        {
            "index": 1,
            "data": {
                "name": "TripByKesAI",
                "description": "AI travel planning application",
                "technologies": ["Python", "FastAPI", "LangGraph"],
            },
        },
    ]

    print("Existing records:")
    pprint(existing_records)

    print("\nExtracted records:")
    pprint(extracted_records)

    # Call actual Groq semantic matching service.
    print("\nCalling Groq semantic matching service...")

    result = find_semantic_matches(
        section="projects",
        unmatched_extracted=extracted_records,
        unmatched_existing=existing_records,
    )

    print("\n========== GROQ RESPONSE ==========\n")

    print(result.model_dump_json(indent=4))

    # Basic validation
    assert result.section == "projects"

    assert len(result.matches) == len(extracted_records), (
        "AI must return exactly one decision per extracted record."
    )

    returned_indices = {
        item.extracted_record_index
        for item in result.matches
    }

    expected_indices = {
        item["index"]
        for item in extracted_records
    }

    assert returned_indices == expected_indices, (
        "AI returned incorrect extracted record indices."
    )

    print("\n========== MATCHING SUMMARY ==========\n")

    for decision in result.matches:

        print("Extracted index:", decision.extracted_record_index)
        print("Existing index:", decision.existing_record_index)
        print("Is match:", decision.is_match)
        print("Confidence:", decision.confidence)
        print("Confidence level:", decision.confidence_level)
        print("Recommendation:", decision.recommendation)
        print("Reason:", decision.match_reason)
        print("----------------------------------------")

    print("\nAll Groq semantic matching validations passed.")

    print("\n========== TEST SUCCESSFUL ==========\n")


if __name__ == "__main__":

    try:
        main()

    except Exception as error:

        print("\n========== TEST FAILED ==========\n")
        print(type(error).__name__, str(error))
        raise
