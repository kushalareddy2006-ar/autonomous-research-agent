from agents.research_agent import research_company

company = input("Enter Company Name: ")

report = research_company(company)

print("\n")
print("=" * 50)
print("RESEARCH REPORT")
print("=" * 50)
print(report)