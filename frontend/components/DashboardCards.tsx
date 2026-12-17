type Props = {
  stats: {
    total_reports: number;
    total_companies: number;
    total_pdfs: number;
    latest_company: string;
  } | null;
};

export default function DashboardCards({ stats }: Props) {
  if (!stats) return null;

  const cards = [
    { label: "Reports generated", value: stats.total_reports },
    { label: "Companies researched", value: stats.total_companies },
    { label: "PDF reports", value: stats.total_pdfs },
    { label: "Latest company", value: stats.latest_company },
  ];

  return (
    <section aria-label="Research overview">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card.label}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              {card.label}
            </h2>
            <p className="mt-3 truncate text-2xl font-semibold text-slate-900">
              {card.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}