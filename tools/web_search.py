import os
from dotenv import load_dotenv
from tavily import TavilyClient

load_dotenv()

client = TavilyClient(api_key=os.getenv("TAVILY_API_KEY"))


def search_company(company_name):
    response = client.search(
        query=f"Latest information about {company_name}",
        search_depth="advanced",
        max_results=5
    )

    results = []

    for item in response["results"]:
        results.append(item["content"])

    return "\n\n".join(results)