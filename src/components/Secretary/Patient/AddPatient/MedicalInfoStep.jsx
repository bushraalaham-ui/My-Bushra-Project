export default function MedicalInfoStep() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-3 shadow-sm">

      <div className="flex justify-end items-center mb-3">
        <h3 className="text-lg font-bold text-[#2563EB]">
          المعلومات الطبية
        </h3>
      </div>

      <div className="grid grid-cols-2 gap-x-3 gap-y-2">

        <Input label="زمرة الدم" placeholder="A+" />
        <Input label="الطبيب المسؤول" placeholder="د. أحمد" />
        <Input label="الطول (سم)" placeholder="170" />
        <Input label="الوزن (كغ)" placeholder="70" />
        <Input label="الأمراض المزمنة" placeholder="سكري" />
        <Input label="الحساسيات" placeholder="لا يوجد" />

      </div>

      <div className="mt-3">

        <label className="block mb-1 text-xs font-bold text-gray-700 text-right">
          التاريخ المرضي
        </label>

        <textarea
          rows={2}
          className="w-full rounded-lg border border-gray-200 bg-[#F8FAFC] p-2 text-xs outline-none resize-none"
          placeholder="اكتب التاريخ المرضي..."
        />

      </div>

    </div>
  );
}

function Input({ label, ...props }) {
  return (
    <div>

      <label className="block mb-1 text-xs font-bold text-gray-700 text-right">
        {label}
      </label>

      <input
        {...props}
        className="
          w-full
          h-9
          rounded-lg
          border
          border-gray-200
          bg-[#F8FAFC]
          px-2
          text-xs
          outline-none
          focus:border-blue-500
        "
      />

    </div>
  );
}