type Props = {
  history: any[];
  search: string;
  setSearch: (value: string) => void;
  deleteReport: (id: number) => void;
};

export default function ReportHistory({
  history,
  search,
  setSearch,
  deleteReport,
}: Props) {
  if (history.length === 0) return null;

  return (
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

        {history
          .filter((item: any) =>
            item.company_name
              .toLowerCase()
              .includes(search.toLowerCase())
          )
          .map((item: any) => (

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
  );
}