import { ChevronDown } from "lucide-react";

export default function SortSelect({ sortBy, setSortBy }) {
  return (
    <div className="relative">
      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        className="w-full h-12 rounded-xl border border-gray-200 px-4 appearance-none outline-none focus:border-blue-500 bg-white"
      >
        <option value="">ترتيب حسب</option>
        <option value="الأحدث">الأحدث</option>
        <option value="الأقدم">الأقدم</option>
        <option value="اسم الطبيب">اسم الطبيب</option>
        <option value="اسم المريض">اسم المريض</option>
        <option value="الحالة">الحالة</option>
      </select>

      <ChevronDown
        size={18}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
      />
    </div>
  );
}