"use client";

import { useEffect, useState } from "react";
import DashboardCards from "../components/DashboardCards";
import ReportHistory from "../components/ReportHistory";
import SearchBar from "../components/SearchBar";
import ReportTabs from "../components/ReportTabs";

const API_BASE_URL =
  (process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000").replace(/\/+$/, "");

export default function Home() {
  const [company, setCompany] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState("research");
  const [stats, setStats] = useState<any>(null);
  const [search, setSearch] = useState("");
  const [analysisError, setAnalysisError] = useState("");

  const analyzeCompany = async () => {
    if (!company.trim() || loading) return;

    setLoading(true);
    setAnalysisError("");

    try {
      const response = await fetch(`${API_BASE_URL}/research`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          company_name: company,
        }),
      });

      if (!response.ok) {
        throw new Error(`Research request failed (${response.status})`);
      }

      const data = await response.json();
      setResult(data);
      setActiveTab("research");
      loadHistory();
      loadDashboard();
    } catch (error) {
      console.error(error);
      setAnalysisError("Unable to generate the report. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const loadHistory = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/reports`);
      if (!response.ok) throw new Error(`Loading reports failed (${response.status})`);
      const data = await response.json();
      setHistory(data);
    } catch (error) {
      console.error(error);
    }
  };

  const loadDashboard = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/dashboard`);
      if (!response.ok) throw new Error(`Loading dashboard failed (${response.status})`);
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadHistory();
    loadDashboard();
  }, []);

  const deleteReport = async (id: number) => {
    const confirmDelete = confirm(
      "Are you sure you want to delete this report?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_BASE_URL}/reports/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error(`Deleting report failed (${response.status})`);
      await response.json();
      loadHistory();
      loadDashboard();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <h1 className="text-lg font-semibold tracking-tight text-slate-900">
            Autonomous Research Agent
          </h1>
          <span className="w-fit rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600">
            AI Business Intelligence
          </span>
        </div>
      </header>

      <div className="mx-auto max-w-7xl space-y-10 px-5 py-8 sm:px-8 sm:py-10">
        <section className="space-y-5">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
              Company research
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Generate a research brief, competitor analysis, and SWOT report.
            </p>
          </div>
          <SearchBar
            company={company}
            setCompany={setCompany}
            analyzeCompany={analyzeCompany}
            loading={loading}
          />
          {loading && (
            <p className="text-sm text-slate-600" role="status" aria-live="polite">
              Generating report. This may take a few moments…
            </p>
          )}
          {analysisError && (
            <p
              className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              role="alert"
            >
              {analysisError}
            </p>
          )}
        </section>

        {stats && <DashboardCards stats={stats} />}

        {result && (
          <section aria-label="Generated report" className="space-y-5">
            <ReportTabs
              result={result}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
            />
            {typeof result.pdf === "string" && (
              <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    PDF report ready
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Download a formatted copy of this research.
                  </p>
                </div>
                <a
                  href={`${API_BASE_URL}/pdfs/${encodeURIComponent(
                    result.pdf.split(/[\\/]/).pop()
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex justify-center rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                >
                  Download PDF
                </a>
              </div>
            )}
          </section>
        )}

        <ReportHistory
          history={history}
          search={search}
          setSearch={setSearch}
          deleteReport={deleteReport}
        />
      </div>
    </main>
  );
}