from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI

from app.schemas import ResearchRequest

from agents.coordinator import generate_complete_report

from tools.report_generator import create_pdf_report


app = FastAPI(
    title="Autonomous Research Agent API",
    version="1.0.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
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

    return {
        "company": request.company_name,
        "report": report,
        "pdf": pdf_path
    }