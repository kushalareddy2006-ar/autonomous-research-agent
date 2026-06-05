from agents.coordinator import generate_complete_report

company = input("Enter Company Name: ")

report = generate_complete_report(company)

print("\n")
print("=" * 60)
print("RESEARCH REPORT")
print("=" * 60)
print(report["research"])

print("\n")
print("=" * 60)
print("COMPETITOR ANALYSIS")
print("=" * 60)
print(report["competitors"])

print("\n")
print("=" * 60)
print("SWOT ANALYSIS")
print("=" * 60)
print(report["swot"])