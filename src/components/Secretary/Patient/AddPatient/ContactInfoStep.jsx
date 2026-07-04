export default function ContactInfoStep() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">

      <div className="flex justify-end items-center mb-5">
        <h3 className="text-lg font-bold text-[#2563EB]">
          معلومات السكن والتواصل
        </h3>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-3">

        <Input label="المدينة" placeholder="دمشق" />

        <Input label="الدولة" placeholder="سوريا" />

        <Input
          label="رقم هاتف للطوارئ"
          placeholder="09XXXXXXXX"
        />

        <Input
          label="FCM Token"
          placeholder="اختياري"
        />

      </div>

      <div className="mt-4">

        <label className="block mb-1 text-sm font-bold text-gray-700 text-right">
          ملاحظات
        </label>

        <textarea
          rows={2}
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
          "
          placeholder="أي ملاحظات إضافية..."
        />

      </div>

    </div>
  );
}

function Input({ label, ...props }) {
  return (
    <div>

      <label className="block mb-1 text-sm font-bold text-gray-700 text-right">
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