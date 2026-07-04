import { Activity } from "lucide-react";

export default function MedicalInfoMedicalRecord() {
  return (
    <div className="bg-white rounded-[22px] border border-gray-200 p-5 shadow-sm">

      {/* عنوان القسم */}
      <div className="flex items-center justify-end gap-2 mb-5">

        <h3 className="text-xl font-bold text-[#2563EB]">
          القياسات الطبية
        </h3>

        <Activity size={22} className="text-[#2563EB]" />

      </div>

      {/* الفورم */}
      <div className="grid grid-cols-2 gap-4">

        <Input
          label="الطول (سم)"
          type="number"
          placeholder="180"
        />

        <Input
          label="الوزن (كغ)"
          type="number"
          placeholder="75"
        />

        <Input
          label="ضغط الدم"
          placeholder="120/80"
        />

        <SelectInput
          label="زمرة الدم"
          options={[
            "A+",
            "A-",
            "B+",
            "B-",
            "AB+",
            "AB-",
            "O+",
            "O-",
          ]}
        />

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

function SelectInput({ label, options }) {
  return (
    <div>

      <label className="block text-sm font-bold text-gray-700 mb-2 text-right">
        {label}
      </label>

      <select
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
        <option value="">اختر...</option>

        {options.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}

      </select>

    </div>
  );
}