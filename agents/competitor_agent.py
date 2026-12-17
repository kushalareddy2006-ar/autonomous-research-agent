from tools.gemini_client import model


def find_competitors(company_name, latest_info, today):
    prompt = f"""
    Today is {today}. Use the latest web information below to identify the top
    competitors of {company_name}. Prefer current, verifiable information and
    do not present outdated details as current. Use the web information for
    current context, but also identify well-known competitors using general
    knowledge when the snippets do not explicitly name them. Do not refuse or
    ask the user for permission to use general knowledge.

    If {company_name} is ambiguous, focus on the primary, major global company
    most commonly associated with that name (for example, PricewaterhouseCoopers
    for "PwC"). Keep the analysis specific to that company and do not mix in
    unrelated organizations such as nonprofits.

    Latest web information:
    {latest_info}

    For each competitor provide:
    1. Competitor Name
    2. Why they compete with {company_name}
    3. Market Segment
    4. Relevant current developments, if supported by the web information

    Format the response professionally.
    """

    response = model.generate_content(prompt)

    return response.text