
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Create the FastAPI application
app = FastAPI(title="Collaborative To-Do API")


# Allow frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Homepage
@app.get("/")
def home():
    return {
        "message": "To-Do API is running!"
    }


# Health check
@app.get("/health")
def health():
    return {
        "status": "healthy"
    }

