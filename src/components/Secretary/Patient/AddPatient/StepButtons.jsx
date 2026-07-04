export default function StepButtons({
  step,
  onNext,
  onBack,
  onCancel,
  onSave,
}) {
  return (
    <div className="flex justify-between items-center mt-7 pt-5 border-t border-gray-200">

      <button
        onClick={onCancel}
        className="
        px-8
        h-12
        rounded-xl
        bg-[#F3F5F9]
        hover:bg-gray-200
        text-gray-700
        font-bold"
      >
        إلغاء
      </button>

      <div className="flex gap-3">

        {step > 1 && (
          <button
            onClick={onBack}
            className="
            px-8
            h-12
            rounded-xl
            bg-gray-200
            hover:bg-gray-300
            font-bold"
          >
            السابق
          </button>
        )}

        {step < 3 ? (
          <button
            onClick={onNext}
            className="
            px-9
            h-12
            rounded-xl
            bg-[#18233F]
            hover:bg-[#0F172A]
            text-white
            font-bold"
          >
            التالي
          </button>
        ) : (
          <button
            onClick={onSave}
            className="
            px-9
            h-12
            rounded-xl
            bg-[#2563EB]
            hover:bg-blue-700
            text-white
            font-bold"
          >
            حفظ المريض
          </button>
        )}

      </div>

    </div>
  );
}