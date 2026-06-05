from agents.research_agent import research_company
from agents.competitor_agent import find_competitors

company = input("Enter Company Name: ")

research_report = research_company(company)

competitor_report = find_competitors(company)

print("\n")
print("=" * 50)
print("RESEARCH REPORT")
print("=" * 50)
print(research_report)

print("\n")
print("=" * 50)
print("COMPETITOR ANALYSIS")
print("=" * 50)
print(competitor_report)