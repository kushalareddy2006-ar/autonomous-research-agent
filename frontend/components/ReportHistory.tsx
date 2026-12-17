type Props = {
  history: any[];
  search: string;
  setSearch: (value: string) => void;
  deleteReport: (id: number) => void;
};

const API_BASE_URL =
  (process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000").replace(/\/+$/, "");

export default function ReportHistory({
  history,
  search,
  setSearch,
  deleteReport,
}: Props) {
  const filteredHistory = history.filter((item: any) =>
    item.company_name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Report history</h2>
          <p className="mt-1 text-sm text-slate-500">
            Browse and download previously generated reports.
          </p>
        </div>
        {history.length > 0 && (
          <label className="w-full sm:max-w-xs">
            <span className="sr-only">Search reports</span>
            <input
              type="search"
              placeholder="Search reports"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
            />
          </label>
        )}
      </div>

      <div className="mt-5 divide-y divide-slate-200 border-y border-slate-200">
        {history.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">
            No reports yet. Analyze a company to create your first report.
          </p>
        ) : filteredHistory.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">
            No reports match “{search}”.
          </p>
        ) : (
          filteredHistory.map((item: any) => {
            const pdfFilename = item.pdf_path.replace(/^reports[\\/]/, "");
            const pdfUrl = `${API_BASE_URL}/pdfs/${encodeURIComponent(pdfFilename)}`;

            return (
              <div
                key={item.id}
                className="flex flex-col gap-4 bg-white py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <h3 className="truncate font-medium text-slate-900">
                    {item.company_name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Report ID: {item.id}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href={pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
                  >
                    Download PDF
                  </a>
                  <button
                    type="button"
                    onClick={() => deleteReport(item.id)}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-slate-500 transition hover:bg-red-50 hover:text-red-700"
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}