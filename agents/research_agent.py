import os
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")

genai.configure(api_key=api_key)

model = genai.GenerativeModel("gemini-2.5-flash")


def research_company(company_name):
    prompt = f"""
    Provide a business research report on {company_name}.

    Include:
    1. Company Overview
    2. Industry
    3. Main Products/Services
    4. Key Strengths
    5. Key Challenges

    Keep it professional and structured.
    """

    response = model.generate_content(prompt)

    return response.text