
import os
import firebase_admin

from pathlib import Path
from dotenv import load_dotenv
from firebase_admin import credentials, auth

# 1. Find backend directory
BASE_DIR = Path(__file__).resolve().parents[2]

# 2. Load backend/.env explicitly
ENV_FILE = BASE_DIR / ".env"
load_dotenv(ENV_FILE, override=True)

# 3. Read Firebase credentials path
CREDENTIAL_PATH_ENV = os.getenv("FIREBASE_CREDENTIALS_PATH")

if not CREDENTIAL_PATH_ENV:
    raise ValueError(
        "FIREBASE_CREDENTIALS_PATH is missing from backend/.env"
    )

# 4. Build the complete credentials path
CREDENTIAL_PATH = BASE_DIR / CREDENTIAL_PATH_ENV

# 5. Check whether credentials file exists
if not CREDENTIAL_PATH.exists():
    raise FileNotFoundError(
        f"Firebase credentials not found: {CREDENTIAL_PATH}"
    )

# 6. Initialize Firebase Admin
if not firebase_admin._apps:
    credential = credentials.Certificate(str(CREDENTIAL_PATH))
    firebase_admin.initialize_app(credential)


# 7. Verify Firebase ID token
def verify_firebase_token(id_token: str):
    decoded_token = auth.verify_id_token(id_token)
    return decoded_token
