import { useState } from "react";
import { CalendarDays } from "lucide-react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";

export default function CustomDatePicker({
  label,
  value,
  onChange,
  placeholder = "اختر التاريخ",
}) {
  const [open, setOpen] = useState(false);

  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  return (
    <div className="relative w-full">

      {label && (
        <label className="block text-sm font-bold text-gray-700 mb-2 text-right">
          {label}
        </label>
      )}

      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="
          w-full
          h-11
          rounded-xl
          border
          border-gray-200
          bg-[#F8FAFC]
          px-3
          flex
          items-center
          justify-between
          hover:border-blue-500
          transition
        "
      >
        <span className="text-sm text-gray-700">
          {value || placeholder}
        </span>

        <CalendarDays
          size={18}
          className="text-gray-400"
        />
      </button>

      {open && (
  <div className="fixed inset-0 flex items-center justify-center z-50">

    {/* الخلفية الغامقة */}
    <div
      className="absolute inset-0 bg-black/30"
      onClick={() => setOpen(false)}
    />

    {/* الكالندر نفسه */}
    <div className="bg-white rounded-2xl shadow-xl border p-3 relative z-50">

      <DayPicker
        mode="single"
        selected={value ? new Date(value) : undefined}
        onSelect={(date) => {
          if (date) {
            onChange(formatDate(date));
            setOpen(false);
          }
        }}
      />

      <div className="flex justify-between mt-3 gap-2">

        <button
          type="button"
          onClick={() => {
            onChange("");
            setOpen(false);
          }}
          className="px-3 py-2 rounded-lg border hover:bg-gray-100"
        >
          مسح
        </button>

        <button
          type="button"
          onClick={() => setOpen(false)}
          className="px-3 py-2 rounded-lg bg-blue-600 text-white"
        >
          إغلاق
        </button>

      </div>

    </div>
  </div>
)}

    </div>
  );
}