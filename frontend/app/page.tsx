"use client";

import { useEffect, useState } from "react";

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
    const response = await fetch(
      `http://127.0.0.1:8000/reports/${id}`,
      {
        method: "DELETE",
      }
    );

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

        <div className="flex gap-4 mt-8">
          <input
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Enter Company Name..."
            className="flex-1 border rounded-lg px-4 py-3"
          />

          <button
            onClick={analyzeCompany}
            className="bg-blue-600 text-white px-6 rounded-lg hover:bg-blue-700"
          >
            Analyze
          </button>
        </div>

        {loading && (
          
          <div className="mt-8 text-center text-xl">
            ⏳ Generating Report...
          </div>
        )}
        {stats && (
  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">

    <div className="bg-white rounded-xl shadow-lg p-5 text-center">
      <h3 className="text-gray-500">📄 Reports</h3>
      <p className="text-3xl font-bold text-blue-600">
        {stats.total_reports}
      </p>
    </div>

    <div className="bg-white rounded-xl shadow-lg p-5 text-center">
      <h3 className="text-gray-500">🏢 Companies</h3>
      <p className="text-3xl font-bold text-purple-600">
        {stats.total_companies}
      </p>
    </div>

    <div className="bg-white rounded-xl shadow-lg p-5 text-center">
      <h3 className="text-gray-500">📑 PDFs</h3>
      <p className="text-3xl font-bold text-green-600">
        {stats.total_pdfs}
      </p>
    </div>

    <div className="bg-white rounded-xl shadow-lg p-5 text-center">
      <h3 className="text-gray-500">📅 Latest</h3>
      <p className="text-xl font-bold text-red-500">
        {stats.latest_company}
      </p>
    </div>

  </div>
)}
        {history.length > 0 && (
  <div className="mt-10">

    <h2 className="text-2xl font-bold mb-4">
      📚 Previous Reports
    </h2>
    <input
  type="text"
  placeholder="🔍 Search reports..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="w-full border rounded-lg px-4 py-3 mb-4"
/>

    <div className="space-y-3">

      {history.filter((item: any) =>
    item.company_name
      .toLowerCase()
      .includes(search.toLowerCase())
  ).map((item: any) => (

        <div
          key={item.id}
          className="bg-white border rounded-xl shadow p-4 flex justify-between items-center"
        >

          <div>

            <h3 className="font-bold text-lg">
              {item.company_name}
            </h3>

            <p className="text-gray-500 text-sm">
              Report ID: {item.id}
            </p>

          </div>

          <div className="flex gap-2">

  <a
    href={`http://127.0.0.1:8000/pdfs/${item.pdf_path.replace("reports/", "")}`}
    target="_blank"
    rel="noopener noreferrer"
    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
  >
    📥 Download
  </a>

  <button
    onClick={() => deleteReport(item.id)}
    className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
  >
    🗑 Delete
  </button>

</div>

        </div>

      ))}

    </div>

  </div>
)}

        {result && (
          <div className="mt-10">

            <h2 className="text-3xl font-bold mb-6">
              {result.company}
            </h2>

            {/* Tabs */}
            <div className="flex gap-2 mb-6">

              <button
                onClick={() => setActiveTab("research")}
                className={`px-4 py-2 rounded-lg font-medium ${
                  activeTab === "research"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200"
                }`}
              >
                📊 Research
              </button>

              <button
                onClick={() => setActiveTab("competitors")}
                className={`px-4 py-2 rounded-lg font-medium ${
                  activeTab === "competitors"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200"
                }`}
              >
                📈 Competitors
              </button>

              <button
                onClick={() => setActiveTab("swot")}
                className={`px-4 py-2 rounded-lg font-medium ${
                  activeTab === "swot"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200"
                }`}
              >
                🧠 SWOT
              </button>
                
            </div>

            {/* Content Area */}
            <div className="bg-gray-50 p-6 rounded-lg mb-6 shadow">

              {activeTab === "research" && (
                <>
                  <h3 className="font-bold text-xl mb-4">
                    📊 Research Analysis
                  </h3>

                  <pre className="whitespace-pre-wrap">
                    {result.report.research}
                  </pre>
                </>
              )}

              {activeTab === "competitors" && (
                <>
                  <h3 className="font-bold text-xl mb-4">
                    📈 Competitor Analysis
                  </h3>

                  <pre className="whitespace-pre-wrap">
                    {result.report.competitors}
                  </pre>
                </>
              )}

              {activeTab === "swot" && (
                <>
                  <h3 className="font-bold text-xl mb-4">
                    🧠 SWOT Analysis
                  </h3>

                  <pre className="whitespace-pre-wrap">
                    {result.report.swot}
                  </pre>
                </>
              )}

            </div>
            <div className="bg-green-100 p-4 rounded-lg">

<h3 className="font-bold">
    📄 PDF Generated Successfully
  </h3>

  <p className="mt-2 mb-3">
    {result.pdf}
  </p>

<a
href={`http://127.0.0.1:8000/pdfs/${result.pdf.replace("reports/", "")}`}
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
