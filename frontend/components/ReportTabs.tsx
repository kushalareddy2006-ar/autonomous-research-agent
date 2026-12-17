type ReportSection = "research" | "competitors" | "swot";

type Props = {
  result: {
    report: Record<ReportSection, string>;
  };
  activeTab: string;
  setActiveTab: (tab: ReportSection) => void;
};

const tabs: { id: ReportSection; label: string }[] = [
  { id: "research", label: "Research" },
  { id: "competitors", label: "Competitors" },
  { id: "swot", label: "SWOT" },
];

export default function ReportTabs({
  result,
  activeTab,
  setActiveTab,
}: Props) {
  const selectedTab = tabs.find((tab) => tab.id === activeTab) ?? tabs[0];

  return (
    <section>
      <div className="flex gap-2 border-b" role="tablist" aria-label="Report sections">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={selectedTab.id === tab.id}
            aria-controls={`panel-${tab.id}`}
            onClick={() => setActiveTab(tab.id)}
            className={`border-b-2 px-4 py-3 text-sm font-medium ${
              selectedTab.id === tab.id
                ? "border-blue-600 text-blue-700"
                : "border-transparent text-gray-600 hover:text-gray-900"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div
        id={`panel-${selectedTab.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${selectedTab.id}`}
        className="whitespace-pre-wrap rounded-b-lg border border-t-0 bg-white p-5 text-gray-800"
      >
        {result.report[selectedTab.id]}
      </div>
    </section>
  );
}