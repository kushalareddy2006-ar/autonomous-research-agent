export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-8">
      <div className="bg-white shadow-xl rounded-2xl p-10 w-full max-w-4xl">
        <h1 className="text-4xl font-bold text-center text-blue-600 mb-6">
          🤖 Autonomous Research Agent
        </h1>

        <p className="text-center text-gray-600 mb-8">
          AI-powered Company Research & SWOT Analysis
        </p>

        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Enter company name..."
            className="flex-1 border border-gray-300 rounded-lg px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold">
            Analyze
          </button>
        </div>

        <div className="mt-10 border-t pt-6">
          <h2 className="text-2xl font-semibold mb-4">
            📊 Results
          </h2>

          <div className="bg-gray-50 rounded-lg p-6 text-gray-500">
            Your research report will appear here...
          </div>
        </div>
      </div>
    </main>
  );
}