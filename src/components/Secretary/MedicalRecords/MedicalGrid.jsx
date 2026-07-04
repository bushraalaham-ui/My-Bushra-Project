export default function MedicalGrid({ patients, onOpen, onOpenTests, }) {
  return (
    <div className="grid grid-cols-3 gap-5">

      {patients.map((p) => (
        <div
          key={p.id}
          className="bg-white rounded-2xl shadow-sm p-5 hover:shadow-lg transition"
        >

          <div className="flex justify-between items-center">

            <div>
              <h3 className="font-bold text-lg text-[#1E2A4A]">
                {p.name}
              </h3>
              <p className="text-gray-500 text-sm">{p.national}</p>
            </div>

            <span className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full">
              {p.status}
            </span>

          </div>

          <div className="mt-4 text-sm text-gray-600 space-y-1">
            <p>👨‍⚕️ الطبيب: {p.doctor}</p>
            <p>📅 آخر زيارة: {p.lastVisit}</p>
            <p>🧪 التحاليل: {p.tests}</p>
          </div>

          <div className="flex gap-2 mt-4">

            <button
              onClick={() => onOpen(p)}
              className="flex-1 bg-[#2563EB] text-white py-2 rounded-xl text-sm hover:bg-blue-700 transition"
            >
              عرض السجل
            </button>

           <button
    onClick={() => onOpenTests(p)}
  className="flex-1 bg-amber-500 text-white py-2 rounded-xl text-sm hover:bg-amber-600 transition"
>
  فحوصات
</button>

          </div>

        </div>
      ))}

    </div>
  );
}