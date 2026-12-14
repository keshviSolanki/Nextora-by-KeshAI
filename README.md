# Nextora by keshAI

**Your Next Career Opportunity.**

Nextora is an AI-powered job hunting platform designed to help candidates discover relevant job opportunities based on their skills and professional profiles.

The platform aims to simplify the job search process through intelligent job recommendations, resume-based skill extraction, and structured application workflows.

## Tech Stack

### Frontend

- React.js
- Vite
- Redux Toolkit
- React Redux
- React Router DOM
- Axios
- Firebase Authentication

### Backend

- Python
- FastAPI
- Pydantic
- SQLAlchemy
- Alembic

### Database & Authentication

- Neon PostgreSQL
- Firebase Authentication
- Firebase Admin SDK

## Project Progress

### Phase 1: Project Setup

- [x] React + Vite frontend setup
- [x] FastAPI backend setup
- [x] Neon PostgreSQL connection
- [x] SQLAlchemy configuration
- [x] Alembic migration setup

### Phase 2: Authentication System

- [x] Firebase Google Authentication
- [x] Firebase Admin SDK integration
- [x] Backend Firebase token verification
- [x] User creation and retrieval in PostgreSQL
- [x] Google login API integration
- [x] Redux Toolkit store configuration
- [x] Authentication slice creation
- [x] Firebase authentication state listener
- [x] Authentication persistence after page refresh
- [x] Protected route implementation
- [x] Automatic login and home page redirection

## Authentication Flow

1. User signs in using Google Authentication.
2. Firebase authenticates the user and generates an ID token.
3. The frontend sends the ID token to the FastAPI backend.
4. Firebase Admin SDK verifies the token.
5. Backend retrieves an existing user or creates a new user in PostgreSQL.
6. Backend returns the application user details.
7. Redux Toolkit stores the authenticated user information.
8. Firebase authentication listener restores the session after page refresh.
9. Protected routes control access to authenticated pages.

## Basic Project Structure

```text
Nextora-by-keshAI/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── auth/
│   │   │       └── AuthListener.jsx
│   │   │
│   │   ├── config/
│   │   │   ├── firebase.js
│   │   │   └── axios.js
│   │   │
│   │   ├── redux-store/
│   │   │   └── store.js
│   │   │
│   │   ├── redux-slice/
│   │   │   └── auth/
│   │   │       └── authSlice.js
│   │   │
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   └── Home.jsx
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
└── backend/
    ├── app/
    │   ├── config/
    │   │   └── firebase.py
    │   │
    │   ├── database/
    │   │   ├── base.py
    │   │   └── connection.py
    │   │
    │   ├── models/
    │   │   ├── __init__.py
    │   │   └── user.py
    │   │
    │   ├── schemas/
    │   │   └── auth_schema.py
    │   │
    │   ├── services/
    │   │   └── auth_service.py
    │   │
    │   ├── controllers/
    │   │   └── auth_controller.py
    │   │
    │   ├── routes/
    │   │   └── auth_routes.py
    │   │
    │   └── main.py
    │
    ├── migrations/
    ├── credentials/
    ├── requirements.txt
    └── alembic.ini
```

## Current Authentication API

**Endpoint:** `POST /api/v1/auth/google`

Request:

```json
{
  "id_token": "FIREBASE_ID_TOKEN"
}
```

Response:

```json
{
  "id": 1,
  "name": "User Name",
  "email": "user@example.com",
  "profile_picture": "https://example.com/profile.jpg"
}
```

## Upcoming Development

- [ ] Logout functionality
- [ ] User profile creation and management
- [ ] Resume upload and parsing
- [ ] Skills extraction from resume
- [ ] Job discovery based on skills
- [ ] Company career opportunity integration
- [ ] AI-powered job recommendations
- [ ] Application management
- [ ] Domain-based assessment system

---

**Project:** Nextora by keshAI  
**Status:** Authentication milestone completed; further development in progress.
