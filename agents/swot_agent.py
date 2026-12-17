from tools.gemini_client import model


def generate_swot(company_name, latest_info, today):
    prompt = f"""
    Perform a current SWOT analysis for {company_name} as of {today}.
    Ground the analysis in the latest web information below. Use dates only when
    supported by this information, and do not state stale dates as current.
    If {company_name} is ambiguous, focus on the primary, major global company
    most commonly associated with that name (for example, PricewaterhouseCoopers
    for "PwC"). Keep the analysis specific to that company and do not mix in
    unrelated organizations such as nonprofits.

    Latest web information:
    {latest_info}

    Include:

    1. Strengths
    2. Weaknesses
    3. Opportunities
    4. Threats

    Format professionally.
    """

    response = model.generate_content(prompt)

    return response.text