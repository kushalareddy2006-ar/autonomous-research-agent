from fastapi import HTTPException

from database.db import SessionLocal
from database.models import Report


def save_report(company_name, report, pdf_path):
    db = SessionLocal()
    try:
        new_report = Report(
            company_name=company_name,
            report=report,
            pdf_path=pdf_path
        )

        db.add(new_report)
        db.commit()
        db.refresh(new_report)
        return new_report
    finally:
        db.close()


def get_all_reports():
    db = SessionLocal()
    try:
        return db.query(Report).order_by(Report.id.desc()).all()
    finally:
        db.close()

def get_dashboard_stats():
    db = SessionLocal()
    try:
        reports = db.query(Report).all()
        total_reports = len(reports)
        total_companies = len({report.company_name for report in reports})
        latest_report = db.query(Report).order_by(Report.id.desc()).first()
        latest_company = latest_report.company_name if latest_report else "None"

        return {
            "total_reports": total_reports,
            "total_companies": total_companies,
            "total_pdfs": total_reports,
            "latest_company": latest_company,
        }
    finally:
        db.close()

def delete_report(report_id):
    db = SessionLocal()
    try:
        report = db.query(Report).filter(Report.id == report_id).first()
        if report is None:
            raise HTTPException(status_code=404, detail="Report not found")

        db.delete(report)
        db.commit()
        return {"message": "Deleted Successfully"}
    finally:
        db.close()
