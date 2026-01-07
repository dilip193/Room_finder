from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from .database import engine, Base
from .routers import auth, rooms

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Room Finder API")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount uploads directory
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

# Include routers
app.include_router(auth.router)
app.include_router(rooms.router)

@app.get("/")
def read_root():
    return {"message": "Room Finder API is running"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}