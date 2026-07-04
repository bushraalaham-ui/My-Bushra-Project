import { ClipboardPlus } from "lucide-react";

export default function ContactInfoMedicalRecord() {
  return (
    <div className="bg-white rounded-[22px] border border-gray-200 p-5 shadow-sm">

      {/* عنوان القسم */}
      <div className="flex items-center justify-end gap-2 mb-5">

        <h3 className="text-xl font-bold text-[#2563EB]">
          التاريخ الطبي
        </h3>

        <ClipboardPlus size={22} className="text-[#2563EB]" />

      </div>

      {/* الحقول */}
      <div className="grid grid-cols-2 gap-4">

        <Input
          label="الأمراض المزمنة"
          placeholder="مثل: السكري"
        />

        <Input
          label="الحساسيات"
          placeholder="مثل: البنسلين"
        />

        <Input
          label="الأدوية الحالية"
          placeholder="مثل: Panadol"
        />

        <Input
          label="العمليات الجراحية"
          placeholder="مثل: استئصال الزائدة"
        />

        <Input
          label="التاريخ المرضي للعائلة"
          placeholder="مثل: ارتفاع ضغط الدم"
        />

      </div>

      {/* الملاحظات */}
      <div className="mt-5">

        <label className="block text-sm font-bold text-gray-700 mb-2 text-right">
          الملاحظات
        </label>

        <textarea
          rows={4}
          className="
            w-full
            rounded-xl
            border
            border-gray-200
            bg-[#F8FAFC]
            p-3
            text-sm
            outline-none
            resize-none
            focus:border-blue-500
          "
          placeholder="اكتب أي ملاحظات..."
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