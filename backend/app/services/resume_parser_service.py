
from io import BytesIO
from pathlib import Path

import pymupdf
from docx import Document


def extract_resume_text(
    file_bytes: bytes,
    filename: str
) -> str:

    extension = Path(filename).suffix.lower()

    if not file_bytes:
        raise ValueError("Uploaded resume is empty.")

    try:
        if extension == ".pdf":
            text_parts = []

            with pymupdf.open(stream=file_bytes, filetype="pdf") as pdf:

                for page in pdf:
                    page_text = page.get_text("text")

                    if page_text.strip():
                        text_parts.append(page_text)

            extracted_text = "\n".join(text_parts)

        elif extension == ".docx":
            document = Document(BytesIO(file_bytes))

            text_parts = []

            # Extract paragraphs
            for paragraph in document.paragraphs:
                if paragraph.text.strip():
                    text_parts.append(paragraph.text)

            # Extract table content
            for table in document.tables:
                for row in table.rows:
                    row_text = " | ".join(
                        cell.text.strip()
                        for cell in row.cells
                    )

                    if row_text.strip():
                        text_parts.append(row_text)

            extracted_text = "\n".join(text_parts)

        else:
            raise ValueError(
                "Unsupported file format. Upload PDF or DOCX."
            )

        if not extracted_text.strip():
            raise ValueError(
                "No readable text found in the resume."
            )

        return extracted_text.strip()

    except ValueError:
        raise

    except Exception as error:
        raise ValueError(
            f"Unable to extract resume text: {str(error)}"
        ) from error
