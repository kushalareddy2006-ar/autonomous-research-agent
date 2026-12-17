type Props = {
  company: string;
  setCompany: (value: string) => void;
  analyzeCompany: () => void;
  loading: boolean;
};

export default function SearchBar({
  company,
  setCompany,
  analyzeCompany,
  loading,
}: Props) {
  return (
    <form
      className="flex flex-col gap-3 sm:flex-row"
      onSubmit={(event) => {
        event.preventDefault();
        analyzeCompany();
      }}
    >
      <label className="sr-only" htmlFor="company-search">
        Company name
      </label>
      <input
        id="company-search"
        value={company}
        onChange={(event) => setCompany(event.target.value)}
        placeholder="Search a company, e.g. PwC"
        className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none placeholder:text-slate-400 focus:border-slate-500 focus:ring-2 focus:ring-slate-200"
      />
      <button
        type="submit"
        disabled={loading || !company.trim()}
        className="rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Generating…" : "Analyze company"}
      </button>
    </form>
  );
}