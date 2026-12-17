
from fastapi import FastAPI
# CORS Configuration
from fastapi.middleware.cors import CORSMiddleware
from app.routes.auth_routes import router as auth_router
from app.routes.resume_routes import router as resume_router

app = FastAPI(
    title="Nextora API",
    description="AI-powered Job Hunting Platform",
    version="1.0.0"
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register authentication routes
app.include_router(
    auth_router,
    prefix="/api/v1"
)

# Register resume routes
app.include_router(
    resume_router,
    prefix="/api/v1"
)


@app.get("/")
def home():
    return {
        "message": "Welcome to Nextora API"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }
