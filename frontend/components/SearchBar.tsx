type Props = {
  company: string;
  setCompany: (value: string) => void;
  analyzeCompany: () => void;
};

export default function SearchBar({
  company,
  setCompany,
  analyzeCompany,
}: Props) {
  return (
    <div className="flex gap-4 mt-8">

      <input
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        placeholder="Enter Company Name..."
        className="flex-1 border rounded-lg px-4 py-3"
      />

      <button
        onClick={analyzeCompany}
        className="bg-blue-600 text-white px-6 rounded-lg hover:bg-blue-700 transition"
      >
        Analyze
      </button>

    </div>
  );
}