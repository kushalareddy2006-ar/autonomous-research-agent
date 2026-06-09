from tools.gemini_client import model


def find_competitors(company_name):
    prompt = f"""
    Identify the top competitors of {company_name}.

    For each competitor provide:
    1. Competitor Name
    2. Why they compete with {company_name}
    3. Market Segment

    Format the response professionally.
    """

    response = model.generate_content(prompt)

    return response.text