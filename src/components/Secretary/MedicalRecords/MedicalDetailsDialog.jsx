import { User, Activity, X } from "lucide-react";

export default function MedicalDetailsDialog({
  open,
  onClose,
  patient,
  onEdit,
}) {
  if (!open || !patient) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

      <div className="bg-[#F6F8FC] w-[850px] max-h-[90vh] overflow-y-auto rounded-[28px] shadow-2xl">

        {/* Header */}
        <div className="flex justify-between items-center px-8 py-6 border-b bg-white rounded-t-[28px]">

          <button
            onClick={onClose}
            className="text-gray-500 hover:text-red-500 text-xl"
          >
            <X />
          </button>

          <h2 className="text-2xl font-bold text-[#2563EB]">
            السجل الطبي
          </h2>

        </div>

        <div className="p-6 space-y-6">

          {/* ================= المعلومات الأساسية ================= */}

          <div className="bg-white rounded-[22px] border border-gray-200 p-5 shadow-sm">

            <div className="flex items-center justify-end gap-2 mb-6">

              <h3 className="text-xl font-bold text-[#2563EB]">
                المعلومات الأساسية
              </h3>

              <User className="text-[#2563EB]" size={22} />

            </div>

            <div className="grid grid-cols-2 gap-4">

              <Field
                label="رقم المريض"
                value={patient.patient_id}
              />

              <Field
                label="الحالة الاجتماعية"
                value={patient.marital_status}
              />

              <Field
                label="عدد الأطفال"
                value={patient.number_of_children}
              />

              <Field
                label="مدخن"
                value={patient.is_smoker ? "نعم" : "لا"}
              />

            </div>

          </div>

          {/* ================= القياسات الطبية ================= */}

          <div className="bg-white rounded-[22px] border border-gray-200 p-5 shadow-sm">

            <div className="flex items-center justify-end gap-2 mb-6">

              <h3 className="text-xl font-bold text-[#2563EB]">
                القياسات الطبية
              </h3>

              <Activity className="text-[#2563EB]" size={22} />

            </div>

            <div className="grid grid-cols-2 gap-4">

              <Field
                label="الطول"
                value={`${patient.height} سم`}
              />

              <Field
                label="الوزن"
                value={`${patient.weight} كغ`}
              />

              <Field
                label="ضغط الدم"
                value={patient.blood_pressure}
              />

              <Field
                label="زمرة الدم"
                value={patient.blood_type}
              />

            </div>

          </div>

          {/* ================= المعلومات الطبية ================= */}

          <div className="bg-white rounded-[22px] border border-gray-200 p-5 shadow-sm">

            <div className="flex items-center justify-end gap-2 mb-6">

              <h3 className="text-xl font-bold text-[#2563EB]">
                المعلومات الطبية
              </h3>

              <Activity className="text-[#2563EB]" size={22} />

            </div>

            <div className="grid grid-cols-2 gap-4">

              <Field
                label="الأمراض المزمنة"
                value={patient.chronic_diseases}
              />

              <Field
                label="الحساسيات"
                value={patient.allergies}
              />

              <Field
                label="الأدوية"
                value={patient.medications}
              />

              <Field
                label="العمليات السابقة"
                value={patient.surgeries}
              />

            </div>

            <div className="mt-5">

              <TextField
                label="التاريخ المرضي للعائلة"
                value={patient.family_history}
              />

            </div>

            <div className="mt-5">

              <TextField
                label="الملاحظات"
                value={patient.notes}
              />

            </div>

          </div>

          {/* Footer */}

       <div className="flex justify-between mt-8">

  <button
    onClick={() => onEdit(patient)}
    className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-3 rounded-xl transition"
  >
    ✏️ تعديل السجل
  </button>

  <button
    onClick={onClose}
    className="bg-[#2563EB] hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition"
  >
    إغلاق
  </button>

</div>

        </div>

      </div>

    </div>
  );
}

/* ==================== Field ==================== */

function Field({ label, value }) {
  return (
    <div>

      <label className="block text-sm font-bold text-gray-700 mb-2 text-right">
        {label}
      </label>

      <div className="w-full h-11 rounded-xl border border-gray-200 bg-[#F8FAFC] px-3 flex items-center text-sm">
        {value || "-"}
      </div>

    </div>
  );
}

/* ==================== TextArea ==================== */

function TextField({ label, value }) {
  return (
    <div>

      <label className="block text-sm font-bold text-gray-700 mb-2 text-right">
        {label}
      </label>

      <div className="min-h-[90px] rounded-xl border border-gray-200 bg-[#F8FAFC] p-3 text-sm whitespace-pre-wrap">
        {value || "-"}
      </div>

    </div>
  );
}