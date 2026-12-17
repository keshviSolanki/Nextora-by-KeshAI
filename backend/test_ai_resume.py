
from pathlib import Path

from app.services.resume_parser_service import extract_resume_text
from app.services.ai_resume_service import extract_resume_data_with_ai


# Put your actual resume PDF in the backend folder.
RESUME_FILE = Path("Keshvi_Solanki_Resume.pdf")


try:
    # Step 1: Read PDF bytes
    if not RESUME_FILE.exists():
        raise FileNotFoundError(
            f"Resume file not found: {RESUME_FILE}"
        )

    file_bytes = RESUME_FILE.read_bytes()

    # Step 2: Extract text from PDF
    resume_text = extract_resume_text(
        file_bytes=file_bytes,
        filename=RESUME_FILE.name
    )

    print("\n========== EXTRACTED PDF TEXT ==========\n")
    print(resume_text)

    # Step 3: Send extracted text to Groq
    result = extract_resume_data_with_ai(resume_text)

    print("\n========== AI EXTRACTION RESULT ==========\n")
    print(result.model_dump_json(indent=4))

    print("\n========== TEST SUCCESSFUL ==========\n")

except Exception as error:
    print("\n========== TEST FAILED ==========\n")
    print(type(error).__name__, str(error))
