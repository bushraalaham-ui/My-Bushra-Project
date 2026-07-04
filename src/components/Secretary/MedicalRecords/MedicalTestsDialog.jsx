export default function MedicalTestsDialog({
  open,
  onClose,
  patient,
}) {
  if (!open || !patient) return null;

  const tests = [
    { name: "CBC - تحليل دم كامل", result: "طبيعي", date: "2026-06-20" },
    { name: "سكر صائم", result: "مرتفع قليلاً", date: "2026-06-18" },
    { name: "كوليسترول", result: "طبيعي", date: "2026-06-15" },
  ];

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white w-[750px] rounded-2xl shadow-xl p-6">

        {/* Header */}
        <div className="flex justify-between items-center border-b pb-3 mb-4">

          <h2 className="text-xl font-bold text-[#1E2A4A]">
            نتائج الفحوصات - {patient.name}
          </h2>

          <button
            onClick={onClose}
            className="text-gray-500 hover:text-red-500 text-xl"
          >
            ✕
          </button>

        </div>

        {/* Content */}
        <div className="space-y-3">

          {tests.map((t, index) => (
            <div
              key={index}
              className="border rounded-xl p-3 flex justify-between items-center"
            >

              <div>
                <p className="font-semibold text-[#1E2A4A]">
                  {t.name}
                </p>
                <p className="text-sm text-gray-500">{t.date}</p>
              </div>

              <span
                className={`px-3 py-1 rounded-full text-sm ${
                  t.result === "طبيعي"
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {t.result}
              </span>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}