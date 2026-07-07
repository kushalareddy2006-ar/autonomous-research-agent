type Props = {
  stats: any;
};

export default function DashboardCards({ stats }: Props) {
  if (!stats) return null;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">

      <div className="bg-white rounded-xl shadow-lg p-5 text-center hover:shadow-2xl transition">
        <h3 className="text-gray-500">📄 Reports</h3>
        <p className="text-3xl font-bold text-blue-600">
          {stats.total_reports}
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-5 text-center hover:shadow-2xl transition">
        <h3 className="text-gray-500">🏢 Companies</h3>
        <p className="text-3xl font-bold text-purple-600">
          {stats.total_companies}
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-5 text-center hover:shadow-2xl transition">
        <h3 className="text-gray-500">📑 PDFs</h3>
        <p className="text-3xl font-bold text-green-600">
          {stats.total_pdfs}
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-5 text-center hover:shadow-2xl transition">
        <h3 className="text-gray-500">📅 Latest</h3>
        <p className="text-xl font-bold text-red-500">
          {stats.latest_company}
        </p>
      </div>

    </div>
  );
}