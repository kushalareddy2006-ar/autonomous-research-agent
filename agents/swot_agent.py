from tools.gemini_client import model


def generate_swot(company_name):
    prompt = f"""
    Perform a SWOT Analysis for {company_name}.

    Include:

    1. Strengths
    2. Weaknesses
    3. Opportunities
    4. Threats

    Format professionally.
    """

    response = model.generate_content(prompt)

    return response.text