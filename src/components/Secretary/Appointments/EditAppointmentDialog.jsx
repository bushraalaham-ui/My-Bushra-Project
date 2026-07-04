import { useEffect, useState } from "react";
import { X } from "lucide-react";

export default function EditAppointmentDialog({
  open,
  onClose,
  appointment,
  onSave,
}) {
  const [formData, setFormData] = useState({
    patient: "",
    doctor: "",
    date: "",
    time: "",
    status: "",
  });

  useEffect(() => {
    if (appointment) {
      setFormData(appointment);
    }
  }, [appointment]);

  if (!open) return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      {/* نفس ستايل AddPatientDialog */}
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
              تعديل الموعد
            </h2>

            <p className="text-gray-500 text-sm mt-1">
              قم بتعديل بيانات الموعد ثم احفظ التغييرات.
            </p>
          </div>

        </div>

        {/* FORM CARD */}
        <div className="bg-white rounded-[22px] border border-gray-200 p-6 shadow-sm">

          <div className="grid grid-cols-2 gap-4">

            {/* المريض */}
            <Input
              label="المريض"
              name="patient"
              value={formData.patient}
              onChange={handleChange}
            />

            {/* الطبيب */}
            <Input
              label="الطبيب"
              name="doctor"
              value={formData.doctor}
              onChange={handleChange}
            />

            {/* التاريخ */}
            <Input
              label="التاريخ"
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
            />

            {/* الوقت */}
            <Input
              label="الوقت"
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
            />

            {/* الحالة */}
            <SelectInput
              label="الحالة"
              name="status"
              value={formData.status}
              onChange={handleChange}
              options={[
                "مؤكد",
                "معلق",
                "مكتمل",
                "ملغي",
                "مؤجل",
              ]}
            />

          </div>
        </div>

        {/* BUTTONS */}
        <div className="flex justify-end gap-3 mt-6">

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
            حفظ التعديلات
          </button>

        </div>

      </div>

    </div>
  );
}

/* ================= INPUT ================= */

function Input({ label, ...props }) {
  return (
    <div>

      <label className="block text-sm font-bold text-gray-700 mb-2 text-right">
        {label}
      </label>

      <input
        {...props}
        className="
          w-full
          h-11
          rounded-xl
          border
          border-gray-200
          bg-[#F8FAFC]
          px-3
          text-sm
          outline-none
          focus:border-blue-500
        "
      />
    </div>
  );
}

/* ================= SELECT ================= */

function SelectInput({ label, options, ...props }) {
  return (
    <div>

      <label className="block text-sm font-bold text-gray-700 mb-2 text-right">
        {label}
      </label>

      <select
        {...props}
        className="
          w-full
          h-11
          rounded-xl
          border
          border-gray-200
          bg-[#F8FAFC]
          px-3
          text-sm
          outline-none
          focus:border-blue-500
        "
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}