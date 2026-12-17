import type { ReactNode } from "react";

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

function renderInlineMarkdown(text: string) {
  const tokens = text.split(
    /(\*\*[^*]+\*\*|__[^_]+__|`[^`]+`|\*[^*\n]+\*|_[^_\n]+_)/g
  );

  return tokens.map((token, index) => {
    if (
      (token.startsWith("**") && token.endsWith("**")) ||
      (token.startsWith("__") && token.endsWith("__"))
    ) {
      return <strong key={index}>{token.slice(2, -2)}</strong>;
    }
    if (
      (token.startsWith("*") && token.endsWith("*")) ||
      (token.startsWith("_") && token.endsWith("_"))
    ) {
      return <em key={index}>{token.slice(1, -1)}</em>;
    }
    if (token.startsWith("`") && token.endsWith("`")) {
      return (
        <code
          key={index}
          className="rounded bg-slate-100 px-1 py-0.5 font-mono text-[0.9em] text-slate-800"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    return token;
  });
}

function renderMarkdown(markdown: string) {
  const blocks: ReactNode[] = [];
  let paragraphLines: string[] = [];
  let listItems: string[] = [];
  let orderedList = false;

  const flushParagraph = () => {
    if (paragraphLines.length > 0) {
      blocks.push(
        <p key={`paragraph-${blocks.length}`}>
          {renderInlineMarkdown(paragraphLines.join(" "))}
        </p>
      );
      paragraphLines = [];
    }
  };

  const flushList = () => {
    if (listItems.length > 0) {
      const List = orderedList ? "ol" : "ul";
      blocks.push(
        <List
          key={`list-${blocks.length}`}
          className={
            orderedList
              ? "list-decimal space-y-1 pl-6"
              : "list-disc space-y-1 pl-6"
          }
        >
          {listItems.map((item, index) => (
            <li key={index}>{renderInlineMarkdown(item)}</li>
          ))}
        </List>
      );
      listItems = [];
    }
  };

  for (const line of markdown.split(/\r?\n/)) {
    const trimmedLine = line.trim();
    const heading = trimmedLine.match(/^(#{1,4})\s+(.+?)\s*#*$/);
    const unorderedItem = trimmedLine.match(/^[-*]\s+(.+)$/);
    const orderedItem = trimmedLine.match(/^\d+[.)]\s+(.+)$/);

    if (!trimmedLine) {
      flushParagraph();
      flushList();
    } else if (/^(---+|\*\*\*+|___+)$/.test(trimmedLine)) {
      flushParagraph();
      flushList();
      blocks.push(
        <hr key={`rule-${blocks.length}`} className="border-slate-200" />
      );
    } else if (heading) {
      flushParagraph();
      flushList();
      const level = heading[1].length;
      const className =
        level === 1
          ? "text-xl font-semibold text-slate-900"
          : level === 2
            ? "text-lg font-semibold text-slate-900"
            : level === 3
              ? "text-base font-semibold text-slate-800"
              : "text-sm font-semibold text-slate-800";
      const Heading = `h${level}` as "h1" | "h2" | "h3" | "h4";
      blocks.push(
        <Heading key={`heading-${blocks.length}`} className={className}>
          {renderInlineMarkdown(heading[2])}
        </Heading>
      );
    } else if (unorderedItem || orderedItem) {
      flushParagraph();
      const isOrdered = Boolean(orderedItem);
      if (listItems.length > 0 && orderedList !== isOrdered) {
        flushList();
      }
      orderedList = isOrdered;
      listItems.push((orderedItem ?? unorderedItem)![1]);
    } else {
      flushList();
      paragraphLines.push(trimmedLine);
    }
  }

  flushParagraph();
  flushList();

  return blocks.map((block, index) => (
    <span className="block" key={index}>
      {block}
    </span>
  ));
}

export default function ReportTabs({
  result,
  activeTab,
  setActiveTab,
}: Props) {
  const selectedTab = tabs.find((tab) => tab.id === activeTab) ?? tabs[0];

  return (
    <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div
        className="flex gap-5 overflow-x-auto border-b border-slate-200 px-5"
        role="tablist"
        aria-label="Report sections"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={selectedTab.id === tab.id}
            aria-controls={`panel-${tab.id}`}
            onClick={() => setActiveTab(tab.id)}
            className={`whitespace-nowrap border-b-2 px-1 py-4 text-sm font-medium transition ${
              selectedTab.id === tab.id
                ? "border-slate-900 text-slate-900"
                : "border-transparent text-slate-500 hover:text-slate-900"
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
        className="space-y-4 p-5 text-sm leading-7 text-slate-700 sm:p-6"
      >
        {renderMarkdown(result.report[selectedTab.id])}
      </div>
    </section>
  );
}