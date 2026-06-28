from database.db import SessionLocal
from database.models import Report


def save_report(company_name, report, pdf_path):
    db = SessionLocal()

    new_report = Report(
        company_name=company_name,
        report=report,
        pdf_path=pdf_path
    )

    db.add(new_report)
    db.commit()
    db.refresh(new_report)
    db.close()

    return new_report


def get_all_reports():
    db = SessionLocal()

    reports = db.query(Report).order_by(Report.id.desc()).all()

    db.close()

    return reports