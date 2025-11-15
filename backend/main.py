from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import json
from pathlib import Path
from typing import List

app = FastAPI(title="Job Finder API")

# Allow frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Job(BaseModel):
    id: int
    title: str
    company: str
    location: str
    url: str

DATA_FILE = Path(__file__).parent / "sample_data.json"

def load_jobs() -> List[Job]:
    try:
        with open(DATA_FILE, "r", encoding="utf-8") as f:
            raw = json.load(f)
            return [Job(**r) for r in raw]
    except Exception as e:
        print("Error loading jobs:", e)
        return []

@app.get("/jobs", response_model=List[Job])
def get_jobs():
    return load_jobs()

@app.get("/")
def root():
    return {"message": "Job Finder Backend is running"}
