# Autonomous Research Agent

AI-powered business intelligence app that researches any company, analyzes competitors, generates a SWOT analysis, saves reports to PostgreSQL, and exports formatted PDF briefs.

- **Live App:** https://autonomous-research-agent-seven.vercel.app
- **Backend API:** https://autonomous-research-agent-r1kv.onrender.com

*(Note: The Render free tier sleeps after 15 minutes of inactivity, so the first request may take ~30–50s to wake up.)*

## Features
- Multi-agent pipeline (`research_agent`, `competitor_agent`, `swot_agent`) powered by Google Gemini
- Clean Next.js SaaS dashboard with tabbed Markdown views and KPI cards
- PostgreSQL persistence with report history, search, and delete
- Formatted multi-page PDF export served via `/pdfs/`

## Tech Stack
- **Frontend:** Next.js, TypeScript, Tailwind CSS (Vercel)
- **Backend:** FastAPI, Python, SQLAlchemy (Render)
- **Database:** PostgreSQL (Render)
- **AI:** Google Gemini API

## Quick Start

**Backend**
```bash
pip install -r requirements.txt
# Add DATABASE_URL, GEMINI_API_KEY, and FRONTEND_URL to .env
uvicorn app.api:app --reload
```

**Frontend**
```bash
cd frontend && npm install
# Add NEXT_PUBLIC_API_URL=[http://127.0.0.1:8000](http://127.0.0.1:8000) to frontend/.env.local
npm run dev
```

## API Endpoints
- `GET /health` — Server status
- `POST /research` — Generate report, save to DB, and create PDF
- `GET /reports` — List saved reports
- `DELETE /reports/{id}` — Delete a report
- `GET /pdfs/{filename}` — Download generated PDF

## Author
**Ainala Kushala Reddy** — [@kushalareddy2006-ar](https://github.com/kushalareddy2006-ar)
