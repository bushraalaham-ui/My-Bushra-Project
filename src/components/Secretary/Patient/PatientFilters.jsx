import { Search } from "lucide-react";

export default function PatientFilters({
  searchName,
  setSearchName,
  selectedDoctor,
  setSelectedDoctor,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
      <div className="grid grid-cols-5 gap-4">

        <div className="relative col-span-2">
          <Search className="absolute right-4 top-4 text-gray-400" size={20} />

          <input
            type="text"
            placeholder="ابحث بالاسم"
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
            className="w-full rounded-xl border border-gray-200 pr-12 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <select
          className="rounded-xl border border-gray-200 px-4"
          value={selectedDoctor}
          onChange={(e) => setSelectedDoctor(e.target.value)}
        >
          <option value="">كل الأطباء</option>
          <option value="د. محمد السبيعي">د. محمد السبيعي</option>
          <option value="د. نورة الشهري">د. نورة الشهري</option>
          <option value="د. أحمد الغامدي">د. أحمد الغامدي</option>
        </select>

      </div>
    </div>
  );
}