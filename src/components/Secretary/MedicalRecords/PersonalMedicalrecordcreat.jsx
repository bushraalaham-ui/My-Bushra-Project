import { User, Activity } from "lucide-react";
export default function PersonalMedicalrecordCreat() {
   return (
    <div
      className="bg-white rounded-[22px] border border-gray-200 p-6 shadow-sm space-y-8"
      dir="rtl"
    >
      {/* ================= المعلومات الأساسية ================= */}

      <div>
        <div className="flex items-center justify-end gap-2 mb-5">
          <h3 className="text-xl font-bold text-[#2563EB]">
            المعلومات الأساسية
          </h3>

          <User size={22} className="text-[#2563EB]" />
        </div>

        <div className="grid grid-cols-2 gap-4">

          <Input
            label="رقم المريض"
            type="number"
            placeholder="9"
          />

          <SelectInput
            label="الحالة الاجتماعية"
            options={[
              "أعزب",
              "متزوج",
              "مطلق",
              "أرمل",
            ]}
          />

          <Input
            label="عدد الأطفال"
            type="number"
            placeholder="2"
          />

          <SelectInput
            label="مدخن؟"
            options={[
              "لا",
              "نعم",
            ]}
          />

        </div>
      </div>

      {/* ================= القياسات الطبية ================= */}

      <div>
        <div className="flex items-center justify-end gap-2 mb-5">
          <h3 className="text-xl font-bold text-[#2563EB]">
            القياسات الطبية
          </h3>

          <Activity
            size={22}
            className="text-[#2563EB]"
          />
        </div>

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

    </div>
  );
}

/* ================= INPUT ================= */

function Input({ label, ...props }) {
  return (
    <div>
      <label className="block text-sm font-bold text-gray-700 mb-1 text-right">
        {label}
      </label>

      <input
        {...props}
        className="
          w-full
          h-10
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
      <label className="block text-sm font-bold text-gray-700 mb-1 text-right">
        {label}
      </label>

      <select
        className="
          w-full
          h-10
          rounded-xl
          border
          border-gray-200
          bg-[#F8FAFC]
          px-3
          text-sm
          outline-none
        "
      >
        {options.map((item) => (
          <option key={item}>{item}</option>
        ))}
      </select>
    </div>
  );
}

/* ================= DATE ================= */

function DateInput({ label }) {
  return (
    <div>
      <label className="block text-sm font-bold text-gray-700 mb-1 text-right">
        {label}
      </label>

      <div className="relative">

        <CalendarDays
          size={16}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="date"
          className="
            w-full
            h-10
            rounded-xl
            border
            border-gray-200
            bg-[#F8FAFC]
            px-3
            text-sm
            outline-none
          "
        />

      </div>
    </div>
  );
}

/* ================= PHONE ================= */

function PhoneInput() {
  return (
    <div>
      <label className="block text-sm font-bold text-gray-700 mb-1 text-right">
        رقم الجوال
      </label>

      <div className="flex gap-2 items-center">

        <input
          className="
            flex-1
            h-10
            rounded-xl
            border
            border-gray-200
            bg-[#F8FAFC]
            px-3
            text-sm
            outline-none
          "
          placeholder="5XXXXXXXX"
        />

        <select
          className="
            w-20
            h-10
            rounded-xl
            border
            border-gray-200
            bg-[#F8FAFC]
            px-2
            text-sm
          "
        >
          <option>+966</option>
          <option>+963</option>
          <option>+962</option>
        </select>

      </div>
    </div>
  );
}