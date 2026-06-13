from database.crud import save_report
from database.db import engine
from database.models import Base

Base.metadata.create_all(bind=engine)
from agents.coordinator import generate_complete_report
from tools.report_generator import create_pdf_report

company = input("Enter Company Name: ")

report = generate_complete_report(company)

pdf_path = create_pdf_report(company, report)

save_report(
    company_name=company,
    report=str(report),
    pdf_path=pdf_path
)

print("\n")
print("=" * 60)
print("RESEARCH REPORT")
print("=" * 60)
print(report["research"])

print("\n")
print("=" * 60)
print("COMPETITOR ANALYSIS")
print("=" * 60)
print(report["competitors"])

print("\n")
print("=" * 60)
print("SWOT ANALYSIS")
print("=" * 60)
print(report["swot"])

print("\n")
print("=" * 60)
print("PDF GENERATED")
print("=" * 60)
print(f"Saved Successfully: {pdf_path}")