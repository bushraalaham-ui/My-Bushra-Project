import { Search } from "lucide-react";

export default function SearchPatient({
  patientSearch,
  setPatientSearch,
}) {
  return (
    <div className="relative">
      <Search
        size={18}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
      />

      <input
        type="text"
        value={patientSearch}
        onChange={(e) => setPatientSearch(e.target.value)}
        placeholder="ابحث عن مريض..."
        className="w-full h-12 rounded-xl border border-gray-200 pr-10 px-4 outline-none focus:border-blue-500"
      />
    </div>
  );
}