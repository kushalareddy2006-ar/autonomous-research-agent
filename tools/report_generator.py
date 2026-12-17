import re
from datetime import date
from html import escape

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    HRFlowable,
    ListFlowable,
    ListItem,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)


def _inline_markdown(text):
    escaped_text = escape(text)
    formatted_text = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", escaped_text)
    return re.sub(
        r"(?<!\*)\*(?!\s)(.+?)(?<!\s)\*(?!\*)",
        r"<i>\1</i>",
        formatted_text,
    )


def _markdown_content(text, styles):
    content = []
    paragraph_lines = []
    bullet_items = []

    def flush_paragraph():
        if paragraph_lines:
            content.append(
                Paragraph(
                    _inline_markdown(" ".join(paragraph_lines)),
                    styles["BodyText"],
                )
            )
            content.append(Spacer(1, 5))
            paragraph_lines.clear()

    def flush_bullets():
        if bullet_items:
            list_items = [
                ListItem(
                    Paragraph(_inline_markdown(item), styles["BodyText"]),
                    leftIndent=12,
                )
                for item in bullet_items
            ]
            content.append(
                ListFlowable(
                    list_items,
                    bulletType="bullet",
                    start="circle",
                    leftIndent=18,
                    bulletFontName="Helvetica",
                    bulletFontSize=7,
                )
            )
            content.append(Spacer(1, 5))
            bullet_items.clear()

    for line in text.splitlines():
        stripped_line = line.strip()
        heading = re.match(r"^(#{1,4})\s+(.+?)\s*#*$", stripped_line)

        if not stripped_line:
            flush_paragraph()
            flush_bullets()
        elif re.fullmatch(r"(?:-{3,}|\*{3,}|_{3,})", stripped_line):
            flush_paragraph()
            flush_bullets()
            content.append(
                HRFlowable(
                    width="100%",
                    thickness=0.7,
                    color=colors.HexColor("#CBD5E1"),
                    spaceBefore=5,
                    spaceAfter=10,
                )
            )
        elif heading:
            flush_paragraph()
            flush_bullets()
            level = len(heading.group(1))
            content.append(
                Paragraph(
                    _inline_markdown(heading.group(2)),
                    styles[f"Heading{level}"],
                )
            )
        elif re.match(r"^\s*[-*]\s+", line):
            flush_paragraph()
            bullet_items.append(re.sub(r"^\s*[-*]\s+", "", line))
        else:
            flush_bullets()
            paragraph_lines.append(stripped_line)

    flush_paragraph()
    flush_bullets()
    return content


def create_pdf_report(company_name, report_data):
    pdf_file = f"reports/{company_name}_Report.pdf"
    doc = SimpleDocTemplate(
        pdf_file,
        pagesize=letter,
        rightMargin=54,
        leftMargin=54,
        topMargin=48,
        bottomMargin=48,
    )

    styles = getSampleStyleSheet()
    styles.add(
        ParagraphStyle(
            name="ReportCompany",
            parent=styles["Normal"],
            fontName="Helvetica-Bold",
            fontSize=11,
            leading=14,
            textColor=colors.HexColor("#475569"),
            alignment=TA_LEFT,
        )
    )
    styles.add(
        ParagraphStyle(
            name="ReportTitle",
            parent=styles["Title"],
            fontName="Helvetica-Bold",
            fontSize=21,
            leading=26,
            textColor=colors.HexColor("#0F172A"),
            alignment=TA_LEFT,
            spaceAfter=0,
        )
    )
    styles.add(
        ParagraphStyle(
            name="ReportDate",
            parent=styles["Normal"],
            fontSize=9,
            leading=12,
            textColor=colors.HexColor("#64748B"),
            alignment=TA_LEFT,
        )
    )
    styles["BodyText"].leading = 15
    styles["BodyText"].spaceAfter = 4
    for level in range(1, 5):
        styles[f"Heading{level}"].textColor = colors.HexColor("#1E3A5F")

    header = Table(
        [[
            Paragraph(escape(company_name), styles["ReportCompany"]),
            Paragraph("BUSINESS INTELLIGENCE", styles["ReportCompany"]),
        ], [
            Paragraph("Research Report", styles["ReportTitle"]),
            "",
        ], [
            Paragraph(f"Generated {date.today():%B %d, %Y}", styles["ReportDate"]),
            "",
        ]],
        colWidths=[doc.width * 0.72, doc.width * 0.28],
    )
    header.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, -1), colors.HexColor("#F1F5F9")),
                ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
                ("ALIGN", (1, 0), (1, 0), "RIGHT"),
                ("LEFTPADDING", (0, 0), (-1, -1), 16),
                ("RIGHTPADDING", (0, 0), (-1, -1), 16),
                ("TOPPADDING", (0, 0), (-1, 0), 16),
                ("BOTTOMPADDING", (0, 0), (-1, 0), 8),
                ("TOPPADDING", (0, 1), (-1, 1), 2),
                ("BOTTOMPADDING", (0, 1), (-1, 1), 3),
                ("TOPPADDING", (0, 2), (-1, 2), 3),
                ("BOTTOMPADDING", (0, 2), (-1, 2), 16),
                ("LINEBELOW", (0, -1), (-1, -1), 2, colors.HexColor("#2563EB")),
            ]
        )
    )

    content = [header, Spacer(1, 22)]
    sections = [
        ("Research Report", "research"),
        ("Competitor Analysis", "competitors"),
        ("SWOT Analysis", "swot"),
    ]

    for title, key in sections:
        content.append(Paragraph(title, styles["Heading1"]))
        content.extend(_markdown_content(report_data[key], styles))
        content.append(Spacer(1, 8))

    doc.build(content)
    return pdf_file
