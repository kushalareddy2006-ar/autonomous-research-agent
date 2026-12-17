from concurrent.futures import ThreadPoolExecutor
from datetime import date

from agents.research_agent import research_company
from agents.competitor_agent import find_competitors
from agents.swot_agent import generate_swot
from tools.web_search import search_company


def generate_complete_report(company):
    latest_info = search_company(company)
    today = date.today().strftime("%B %d, %Y")

    with ThreadPoolExecutor(max_workers=3) as executor:
        research_future = executor.submit(research_company, company, latest_info)
        competitors_future = executor.submit(
            find_competitors, company, latest_info, today
        )
        swot_future = executor.submit(generate_swot, company, latest_info, today)

        return {
            "research": research_future.result(),
            "competitors": competitors_future.result(),
            "swot": swot_future.result(),
        }
