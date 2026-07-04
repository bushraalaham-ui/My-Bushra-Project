import { UserPlus } from "lucide-react";

export default function StepperHeader({ mode = "create" }) {
  return (
    <div className="px-10 pt-8 pb-4">

      <div className="flex justify-between items-center">

        {/* الأيقونة */}
        <div className="bg-[#2563EB] w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg">
          <UserPlus color="white" size={24} />
        </div>

        {/* العنوان والوصف */}
        <div className="text-right ml-25">
          <h2 className="text-2xl font-bold text-[#1E2A4A]">
             {mode === "edit"
            ? "تعديل سجل المريض"
            : "تسجيل مريض جديد"}
          </h2>

          <p className="text-gray-500 mt-2 text-base leading-relaxed">
            يرجى ملء كافة البيانات بدقة لضمان جودة الخدمة الطبية.
          </p>
        </div>

      </div>

    </div>
  );
}