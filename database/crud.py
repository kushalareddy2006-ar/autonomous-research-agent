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
def get_dashboard_stats():
    db = SessionLocal()

    reports = db.query(Report).all()

    total_reports = len(reports)

    companies = list(
        set(report.company_name for report in reports)
    )

    total_companies = len(companies)

    latest_company = (
        reports[-1].company_name if reports else "None"
    )

    db.close()

    return {
        "total_reports": total_reports,
        "total_companies": total_companies,
        "total_pdfs": total_reports,
        "latest_company": latest_company,
    }
def delete_report(report_id):
    db = SessionLocal()

    report = db.query(Report).filter(Report.id == report_id).first()

    if report:
        db.delete(report)
        db.commit()

    db.close()

    return {"message": "Deleted Successfully"}