import os
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")

genai.configure(api_key=api_key)

model = genai.GenerativeModel("gemini-2.5-flash")


def generate_swot(company_name):
    prompt = f"""
    Perform a SWOT Analysis for {company_name}.

    Include:

    1. Strengths
    2. Weaknesses
    3. Opportunities
    4. Threats

    Format professionally.
    """

    response = model.generate_content(prompt)

    return response.text