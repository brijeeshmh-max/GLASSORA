from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine
from app import models
from app.routes import enquiries, reviews, admin, chat


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Create database tables if they do not exist.
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(
    title="GLASSORA API",
    description="Backend API for the GLASSORA architectural glass website.",
    version="1.0.0",
    lifespan=lifespan,
)


# ---------- CORS CONFIGURATION ----------

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        # Local development
        "http://127.0.0.1:5500",
        "http://localhost:5500",
        "http://127.0.0.1:5501",
        "http://localhost:5501",
        "http://127.0.0.1:3000",
        "http://localhost:3000",

        # Production website
        "https://brijeeshmh-max.github.io",
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST", "PATCH", "DELETE"],
    allow_headers=["Content-Type", "Authorization"],
)


# ---------- REGISTER ROUTES ----------

app.include_router(enquiries.router)
app.include_router(reviews.router)
app.include_router(admin.router)
app.include_router(chat.router)


@app.get("/")
def home():
    return {
        "message": "Welcome to GLASSORA API!"
    }