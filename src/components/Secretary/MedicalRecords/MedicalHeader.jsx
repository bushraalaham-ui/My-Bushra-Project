import { Plus, Search } from "lucide-react";

export default function MedicalHeader({ 
     search,
  setSearch, onOpenCreate,
}) {
  return (
    <>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">

        <div>
          <h1 className="text-3xl font-bold text-[#1E2A4A]">
            السجلات الطبية
          </h1>

          <p className="text-gray-500 mt-1">
            إدارة ومتابعة السجلات الطبية للمرضى
          </p>
        </div>

        <button
    onClick={onOpenCreate}
  className="bg-[#2563EB] text-white px-5 py-3 rounded-xl flex items-center gap-2 shadow-lg hover:bg-blue-700 transition"
>
  <Plus size={18} />
  سجل طبي جديد
</button>

      </div>

      {/* Search */}
      <div className="mb-6 flex items-center bg-white rounded-xl shadow px-4 py-3 gap-2">
        <Search size={18} className="text-gray-400" />

        <input
          type="text"
          placeholder="ابحث عن مريض..."
          className="w-full outline-none"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
    </>
  );
}