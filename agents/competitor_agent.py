import os
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")

genai.configure(api_key=api_key)

model = genai.GenerativeModel("gemini-2.5-flash")


def find_competitors(company_name):
    prompt = f"""
    Identify the top competitors of {company_name}.

    For each competitor provide:
    1. Competitor Name
    2. Why they compete with {company_name}
    3. Market Segment

    Format the response professionally.
    """

    response = model.generate_content(prompt)

    return response.text