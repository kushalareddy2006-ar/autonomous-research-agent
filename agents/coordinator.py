from agents.research_agent import research_company
from agents.competitor_agent import find_competitors
from agents.swot_agent import generate_swot


def generate_complete_report(company):

    research = research_company(company)

    competitors = find_competitors(company)

    swot = generate_swot(company)

    return {
        "research": research,
        "competitors": competitors,
        "swot": swot
    }