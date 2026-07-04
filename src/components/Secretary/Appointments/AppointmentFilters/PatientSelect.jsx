import { ChevronDown } from "lucide-react";

export default function PatientSelect() {
  return (
    <div className="relative">
      <select className="w-full h-12 rounded-xl border border-gray-200 px-4 appearance-none outline-none focus:border-blue-500 bg-white">
        <option>اختر المريض</option>
        <option>أحمد محمد</option>
        <option>سارة عبدالله</option>
        <option>خالد سعيد</option>
      </select>

      <ChevronDown
        size={18}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
      />
    </div>
  );
}