"use client";

import { useEffect, useState } from "react";
import DashboardCards from "../components/DashboardCards";
import ReportHistory from "../components/ReportHistory";
import SearchBar from "../components/SearchBar";
import ReportTabs from "../components/ReportTabs";

export default function Home() {
  const [company, setCompany] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState("research");
  const [stats, setStats] = useState<any>(null);
  const [search, setSearch] = useState("");

  const analyzeCompany = async () => {
    if (!company) return;

    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/research", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          company_name: company,
        }),
      });

      const data = await response.json();
      setResult(data);
      setActiveTab("research");
      loadHistory();
      loadDashboard();
    } catch (error) {
      console.error(error);
      alert("Failed to connect to backend.");
    }

    setLoading(false);
  };

  const loadHistory = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/reports");
      const data = await response.json();
      setHistory(data);
    } catch (error) {
      console.error(error);
    }
  };

  const loadDashboard = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/dashboard");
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
      const response = await fetch(`http://127.0.0.1:8000/reports/${id}`, {
        method: "DELETE",
      });

      console.log("Status:", response.status);

      const data = await response.json();
      console.log(data);

      loadHistory();
      loadDashboard();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-purple-100 p-8">
      <div className="max-w-5xl mx-auto bg-white/80 backdrop-blur-md shadow-2xl rounded-3xl p-8 border border-white">
        <h1 className="text-5xl font-extrabold text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          🤖 Autonomous Research Agent
        </h1>

        <p className="text-center text-gray-500 mt-2">
          AI Powered Company Research Platform
        </p>

        <SearchBar
          company={company}
          setCompany={setCompany}
          analyzeCompany={analyzeCompany}
        />

        {loading && (
          <div className="mt-8 text-center text-xl">
            ⏳ Generating Report...
          </div>
        )}

        <DashboardCards stats={stats} />

        <ReportHistory
          history={history}
          search={search}
          setSearch={setSearch}
          deleteReport={deleteReport}
        />

        {result && (
          <div className="mt-10">
            <ReportTabs
              result={result}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
            />

            <div className="bg-green-100 p-4 rounded-lg mt-4">
              <h3 className="font-bold">📄 PDF Generated Successfully</h3>

              <p className="mt-2 mb-3">{result.pdf}</p>

              <a
                href={`http://127.0.0.1:8000/pdfs/${result.pdf.replace(
                  "reports/",
                  ""
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
              >
                ⬇️ Download PDF
              </a>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}