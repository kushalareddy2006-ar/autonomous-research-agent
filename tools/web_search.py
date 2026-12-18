import os
from dotenv import load_dotenv
from tavily import TavilyClient

load_dotenv()

api_key = os.getenv("TAVILY_API_KEY")
if not api_key:
    raise RuntimeError(
        "TAVILY_API_KEY is missing. Set it in the environment or your .env file."
    )

client = TavilyClient(api_key=api_key)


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