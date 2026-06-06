from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, PageBreak
from reportlab.lib.styles import getSampleStyleSheet


def create_pdf_report(company_name, report_data):

    pdf_file = f"reports/{company_name}_Report.pdf"

    doc = SimpleDocTemplate(pdf_file, pagesize=letter)

    styles = getSampleStyleSheet()

    content = []

    title = Paragraph(
        f"<b>{company_name} Business Intelligence Report</b>",
        styles["Title"]
    )

    content.append(title)

    content.append(PageBreak())

    content.append(
        Paragraph("<b>Research Report</b>", styles["Heading1"])
    )

    content.append(
        Paragraph(report_data["research"].replace("\n", "<br/>"),
                  styles["BodyText"])
    )

    content.append(PageBreak())

    content.append(
        Paragraph("<b>Competitor Analysis</b>", styles["Heading1"])
    )

    content.append(
        Paragraph(report_data["competitors"].replace("\n", "<br/>"),
                  styles["BodyText"])
    )

    content.append(PageBreak())

    content.append(
        Paragraph("<b>SWOT Analysis</b>", styles["Heading1"])
    )

    content.append(
        Paragraph(report_data["swot"].replace("\n", "<br/>"),
                  styles["BodyText"])
    )

    doc.build(content)

    return pdf_file