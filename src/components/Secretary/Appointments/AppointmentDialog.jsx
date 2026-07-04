import { X } from "lucide-react";
import AppointmentInfoStep from "./AppointmentInfoStep";

export default function AppointmentDialog({ open, onClose }) {
  if (!open) return null;

  const handleSave = () => {
    alert("سيتم ربط حفظ الموعد مع الـ API لاحقًا");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-[#F6F8FC] w-[690px] rounded-[28px] shadow-2xl px-10 py-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">

          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full hover:bg-gray-200 flex items-center justify-center transition"
          >
            <X size={20} />
          </button>

          <div className="text-right">
            <h2 className="text-3xl font-bold text-[#1E3A8A]">
              حجز موعد
            </h2>

            <p className="text-gray-500 text-sm mt-1">
              أدخل بيانات الموعد ثم اضغط حفظ.
            </p>
          </div>

        </div>

        {/* الفورم */}
        <AppointmentInfoStep />

        {/* Buttons */}
        <div className="flex justify-end gap-3 mt-8">

          <button
            onClick={onClose}
            className="px-6 py-3 rounded-xl border border-gray-300 bg-white hover:bg-gray-100 transition"
          >
            إلغاء
          </button>

          <button
            onClick={handleSave}
            className="px-8 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            حفظ الموعد
          </button>

        </div>

      </div>

    </div>
  );
}