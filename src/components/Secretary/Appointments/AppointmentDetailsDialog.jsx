import { X } from "lucide-react";

export default function AppointmentDetailsDialog({
  open,
  onClose,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white rounded-2xl w-full max-w-lg p-6">

        <div className="flex justify-between mb-6">

          <h2 className="text-2xl font-bold">
            تفاصيل الموعد
          </h2>

          <button onClick={onClose}>
            <X />
          </button>

        </div>

        <div className="space-y-4">

          <div>
            <strong>المريض:</strong> أحمد محمد
          </div>

          <div>
            <strong>الطبيب:</strong> د. محمد أحمد
          </div>

          <div>
            <strong>التاريخ:</strong> 30 / 6 / 2026
          </div>

          <div>
            <strong>الوقت:</strong> 09:00
          </div>

          <div>
            <strong>الحالة:</strong> مؤكد
          </div>

          <div>
            <strong>الملاحظات:</strong>

            <p className="mt-2 text-gray-600">
              لا توجد ملاحظات.
            </p>

          </div>

        </div>

        <div className="mt-8 flex justify-end">

          <button
            onClick={onClose}
            className="bg-blue-600 text-white px-5 py-2 rounded-xl"
          >
            إغلاق
          </button>

        </div>

      </div>

    </div>
  );
}