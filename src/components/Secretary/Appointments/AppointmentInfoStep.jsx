import {
  CalendarDays,
  Clock3,
  FileText,
  Stethoscope,
  UserRound,
} from "lucide-react";
import CustomDatePicker from "../CustomDatePicker";
import { useState } from "react"; 
export default function AppointmentInfoStep() {
     const [appointmentDate, setAppointmentDate] = useState("");
  return (
    <div
      className="bg-white rounded-[22px] border border-gray-200 p-6 shadow-sm"
      dir="rtl"
    >
      {/* عنوان القسم */}
      <div className="flex items-center justify-end gap-2 mb-6">

        <h3 className="text-xl font-bold text-[#2563EB]">
          معلومات الموعد
        </h3>

        <CalendarDays
          size={22}
          className="text-[#2563EB]"
        />

      </div>

      {/* الحقول */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-4">

        <SelectInput
          icon={<UserRound size={17} />}
          label="المريض"
          options={[
            "اختر المريض",
            "أحمد محمد",
            "سارة علي",
            "محمد سعيد",
          ]}
        />

        <SelectInput
          icon={<Stethoscope size={17} />}
          label="الطبيب"
          options={[
            "اختر الطبيب",
            "د. محمد أحمد",
            "د. خالد يوسف",
            "د. فاطمة علي",
          ]}
        />

       <CustomDatePicker
  label="تاريخ الموعد"
  value={appointmentDate}
  onChange={setAppointmentDate}
/>

        <TimeInput />

       <Input
  icon={<FileText size={17} />}
  label="المبلغ المدفوع"
  type="number"
  placeholder="مثال: 250"
/>
 </div>
    </div>
  );
}
function Input({
  label,
  icon,
  ...props
}) {
  return (
    <div>
      <label className="block text-sm font-bold text-gray-700 mb-2 text-right">
        {label}
      </label>

      <div className="relative">

        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            {icon}
          </div>
        )}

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
    </div>
  );
}

/* ================= SELECT ================= */

function SelectInput({
  label,
  options,
  icon,
}) {
  return (
    <div>

      <label className="block text-sm font-bold text-gray-700 mb-2 text-right">
        {label}
      </label>

      <div className="relative">

        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            {icon}
          </div>
        )}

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
          {options.map((item) => (
            <option key={item}>
              {item}
            </option>
          ))}
        </select>

      </div>

    </div>
  );
}

/* ================= TIME ================= */

function TimeInput() {
  return (
    <div>

      <label className="block text-sm font-bold text-gray-700 mb-2 text-right">
        وقت الموعد
      </label>

      <div className="relative">

        <Clock3
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="time"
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

    </div>
  );
}
