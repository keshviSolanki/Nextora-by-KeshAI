
from pathlib import Path
import json

from app.services.resume_parser_service import extract_resume_text
from app.services.ai_resume_service import extract_resume_data_with_ai
from app.services.resume_comparison_service import (
    load_master_profile,
    compare_resume_with_master_profile,
)


# --------------------------------------------------
# Resume PDF
# --------------------------------------------------

BASE_DIR = Path(__file__).resolve().parent

RESUME_FILE = BASE_DIR / "Keshvi_Solanki_Resume.pdf"


# --------------------------------------------------
# Main Test
# --------------------------------------------------

def main():

    print("\n========== NEXTORA RESUME COMPARISON ==========\n")

    # Step 1: Load existing Master Profile
    print("Step 1: Loading Master Profile...")

    master_profile = load_master_profile()

    print("Master Profile loaded successfully.")

    # Step 2: Read resume PDF
    print("\nStep 2: Reading resume PDF...")

    if not RESUME_FILE.exists():
        raise FileNotFoundError(
            f"Resume file not found: {RESUME_FILE}"
        )

    file_bytes = RESUME_FILE.read_bytes()

    # Step 3: Extract PDF text
    print("\nStep 3: Extracting PDF text...")

    resume_text = extract_resume_text(
        file_bytes=file_bytes,
        filename=RESUME_FILE.name,
    )

    print("PDF text extracted successfully.")

    # Step 4: AI extraction
    print("\nStep 4: Extracting structured data using Groq AI...")

    ai_result = extract_resume_data_with_ai(resume_text)

    extracted_data = ai_result.model_dump(mode="json")

    print("AI extraction completed successfully.")

    # Step 5: Compare both datasets
    print("\nStep 5: Comparing Master Profile with AI data...")

    comparison_result = compare_resume_with_master_profile(
        extracted_data=extracted_data,
        master_profile=master_profile,
    )

    # Step 6: Display comparison
    print("\n========== COMPARISON RESULT ==========\n")

    print(
        json.dumps(
            comparison_result,
            indent=4,
            ensure_ascii=False,
            default=str,
        )
    )

    # Step 7: Save comparison output for inspection
    output_file = BASE_DIR / "resume_comparison_result.json"

    with output_file.open("w", encoding="utf-8") as file:
        json.dump(
            comparison_result,
            file,
            indent=4,
            ensure_ascii=False,
            default=str,
        )

    print("\nComparison result saved to:")
    print(output_file)

    print("\n========== COMPARISON TEST SUCCESSFUL ==========\n")


if __name__ == "__main__":
    try:
        main()

    except Exception as error:
        print("\n========== COMPARISON TEST FAILED ==========\n")
        print(type(error).__name__, str(error))
