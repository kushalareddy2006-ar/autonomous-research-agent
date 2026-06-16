"use client";

import { useState } from "react";

export default function Home() {
  const [company, setCompany] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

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
    } catch (error) {
      console.error(error);
      alert("Failed to connect to backend.");
    }

    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-2xl p-8">

        <h1 className="text-4xl font-bold text-center text-blue-600">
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

        {result && (

          <div className="mt-10">

            <h2 className="text-3xl font-bold mb-4">
              {result.company}
            </h2>

            <div className="bg-gray-50 p-6 rounded-lg mb-6">

              <h3 className="font-bold text-xl mb-2">
                📊 Research
              </h3>

              <pre className="whitespace-pre-wrap">
                {result.report.research}
              </pre>

            </div>

            <div className="bg-gray-50 p-6 rounded-lg mb-6">

              <h3 className="font-bold text-xl mb-2">
                📈 Competitors
              </h3>

              <pre className="whitespace-pre-wrap">
                {result.report.competitors}
              </pre>

            </div>

            <div className="bg-gray-50 p-6 rounded-lg mb-6">

              <h3 className="font-bold text-xl mb-2">
                🧠 SWOT
              </h3>

              <pre className="whitespace-pre-wrap">
                {result.report.swot}
              </pre>

            </div>

            <div className="bg-green-100 p-4 rounded-lg">

              📄 PDF Generated:

              <br />

              {result.pdf}

            </div>

          </div>

        )}

      </div>

    </main>
  );
}