import { Mail, CalendarDays, Phone } from "lucide-react";
import { useState } from "react";
import CustomDatePicker from "../../CustomDatePicker";
export default function PersonalInfoStep() {
  const [appointmentDate, setAppointmentDate] = useState("");
  const [birthDate, setBirthDate] = useState("");
  return (
    <div
      className="bg-white rounded-[22px] border border-gray-200 p-4 shadow-sm"
      dir="rtl"
    >
      {/* عنوان القسم */}
      <div className="flex items-center justify-end gap-2 mb-5 w-full">

        <h3 className="text-xl font-bold text-[#2563EB] text-right">
          المعلومات الشخصية
        </h3>

        <svg
          width="20"
          height="20"
          fill="none"
          stroke="#2563EB"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M20 21a8 8 0 1 0-16 0"></path>
          <circle cx="12" cy="7" r="4"></circle>
        </svg>

      </div>

      {/* الفورم */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-3">

        <Input
          label="الاسم الكامل للمريض"
          placeholder="مثال: محمد أحمد العتيبي"
        />
 <PhoneInput />
        <Input
          label="العمر"
          type="number"
          placeholder="00"
        />

        <SelectInput
          label="الجنس"
          options={["ذكر", "أنثى"]}
        />

       <CustomDatePicker
  label="تاريخ الميلاد"
  value={birthDate}
  onChange={setBirthDate}
/>
       <><input type="pas" /></>

       

      </div>

      {/* البريد */}
      <div className="mt-4">

        <label className="block text-sm font-bold text-gray-700 mb-2 text-right">
          البريد الإلكتروني (اختياري)
        </label>

        <div className="relative">

          <Mail
            size={16}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            className="
              w-full
              h-10
              rounded-xl
              border
              border-gray-200
              bg-[#F8FAFC]
              px-4
              pr-4
              text-sm
              outline-none
              focus:border-blue-500
            "
            placeholder="example@email.com"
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