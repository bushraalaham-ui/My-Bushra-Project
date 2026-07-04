export default function AppointmentTabs({ activeTab, onTabChange }) {
  const tabs = [
    "الكل",
    "مؤكد",
    "معلق",
    "مكتمل",
    "ملغي",
    "مؤجل",
  ];

  return (
    <div className="flex gap-3 mb-8 flex-wrap">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onTabChange(tab)}
          className={`px-5 py-2 rounded-xl transition ${
            activeTab === tab
              ? "bg-blue-600 text-white"
              : "bg-white border hover:bg-gray-50"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}