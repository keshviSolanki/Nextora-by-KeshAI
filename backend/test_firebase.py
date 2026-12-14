
import firebase_admin
from app.config.firebase import verify_firebase_token
try:
    firebase_app = firebase_admin.get_app()

    print("Firebase Admin initialized successfully!")
    print("Firebase Project:", firebase_app.project_id)

except Exception as error:
    print("Firebase initialization failed!")
    print(error)
