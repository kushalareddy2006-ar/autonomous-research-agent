from tools.web_search import search_company
from tools.gemini_client import model


def research_company(company_name):

    latest_info = search_company(company_name)

    prompt = f"""
    You are a professional business analyst.

    Using the latest web information below:

    {latest_info}

    Generate a detailed report on {company_name} including:

    1. Company Overview
    2. Industry
    3. Products & Services
    4. Business Model
    5. Strengths
    6. Challenges
    7. Recent Developments

    Format professionally.
    """

    response = model.generate_content(prompt)

    return response.text