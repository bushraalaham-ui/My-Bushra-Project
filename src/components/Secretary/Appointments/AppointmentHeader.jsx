import { CalendarPlus } from "lucide-react";

export default function AppointmentHeader({ onBook }) {
  return (
    <div className="flex items-center justify-between mb-8">

      <div>
        <h1 className="text-3xl font-bold text-gray-800">
          إدارة المواعيد
        </h1>

        <p className="text-gray-500 mt-2">
          إدارة جميع مواعيد المرضى والأطباء
        </p>
      </div>

      <button
        onClick={onBook}
        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl transition"
      >
        <CalendarPlus size={20} />

        حجز موعد
      </button>

    </div>
  );
}