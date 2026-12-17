import json
import os

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware

from database.db import Base, engine
from database.crud import get_dashboard_stats
from database.crud import delete_report
from database import models

from app.schemas import ResearchRequest

from agents.coordinator import generate_complete_report
from tools.report_generator import create_pdf_report

from database.crud import save_report, get_all_reports

load_dotenv()

frontend_urls = os.getenv("FRONTEND_URL") or "http://localhost:3000"
allowed_origins = [
    origin.strip().rstrip("/")
    for origin in frontend_urls.split(",")
    if origin.strip()
]
vercel_origin = "https://autonomous-research-agent-seven.vercel.app"
if vercel_origin not in allowed_origins:
    allowed_origins.append(vercel_origin)

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Autonomous Research Agent API",
    version="1.0.0"
)

# Serve PDF files
os.makedirs("reports", exist_ok=True)
app.mount("/pdfs", StaticFiles(directory="reports"), name="pdfs")

# Allow frontend to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "Welcome to Autonomous Research Agent API"
    }


@app.get("/health")
def health():
    return {
        "status": "Running Successfully"
    }


@app.post("/research")
def research(request: ResearchRequest):

    report = generate_complete_report(request.company_name)

    pdf_path = create_pdf_report(
        request.company_name,
        report
    )

    # Save report to PostgreSQL
    save_report(
        request.company_name,
        json.dumps(report),
        pdf_path
    )

    return {
        "company": request.company_name,
        "report": report,
        "pdf": pdf_path
    }


@app.get("/reports")
def reports():
    return get_all_reports()
@app.get("/dashboard")
def dashboard():
    return get_dashboard_stats()
@app.delete("/reports/{report_id}")
def remove_report(report_id: int):
    return delete_report(report_id)