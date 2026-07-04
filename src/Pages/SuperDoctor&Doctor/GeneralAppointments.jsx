import { useState } from 'react';
import {
  Search,
  CalendarDays,
  Plus,
  MoreVertical
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { appointments as initialAppointments } from '../../data/medicalCenterData';

export function GeneralAppointments() {

  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const appointments = initialAppointments;

  const filteredAppointments = appointments.filter(app =>
    app.patientName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusStyle = (status) => {
    switch (status) {
      case 'مؤكد':
        return 'bg-green-50 text-green-600';
      case 'انتظار':
        return 'bg-amber-50 text-amber-600';
      case 'ملغي':
        return 'bg-red-50 text-red-500';
      default:
        return 'bg-gray-50 text-gray-500';
    }
  };

  return (
    <div className="p-8 space-y-6 min-h-screen " dir="rtl">

      {/* ================= HEADER ================= */}
      <div className="bg-white p-8 rounded-[2.5rem] border border-[#25527E]/10 shadow-sm">

        <div className="flex flex-col lg:flex-row justify-between gap-6">

          {/* TITLE */}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-[#25527E] rounded-lg text-white">
                <CalendarDays className="w-5 h-5" />
              </div>
              <h1 className="text-2xl font-[900] text-[#25527E]">
                جدول المواعيد
              </h1>
            </div>

            <p className="text-gray-400 text-sm font-bold">
              لديك {appointments.length} مواعيد
            </p>
          </div>

          {/* ACTIONS */}
          <div className="flex items-center gap-3">

            <div className="relative">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 w-4 h-4" />
              <input
                type="text"
                placeholder="ابحث عن مريض..."
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pr-10 pl-4 py-3 bg-gray-50 rounded-xl text-sm outline-none border border-transparent focus:border-[#25527E]/20"
              />
            </div>

            <button
              onClick={() => navigate('/schedules_mangment')}
              className="flex items-center gap-2 px-6 py-3 bg-[#25527E] text-white rounded-2xl font-black text-sm hover:bg-[#1a3a5a]"
            >
              <Plus size={16} />
              إدارة الدوامات
            </button>

          </div>
        </div>
      </div>

      {/* ================= TABLE ================= */}
      <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden">

        <table className="w-full text-sm">

          {/* HEADER */}
          <thead className="bg-[#F9FBFD] text-gray-400 text-xs font-black">
            <tr>
              <th className="p-4 text-right">#</th>
              <th className="p-4 text-right">المريض</th>
              <th className="p-4 text-right">الطبيب</th>
              <th className="p-4 text-right">التاريخ</th>
              <th className="p-4 text-right">الوقت</th>
              <th className="p-4 text-right">الحالة</th>
              <th className="p-4 text-right">الإجراء</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {filteredAppointments.length > 0 ? (
              filteredAppointments.map((app, index) => (
                <tr
                  key={app.id}
                  className="border-t hover:bg-[#F8FAFC] transition"
                >

                  <td className="p-4 text-gray-400 font-black">
                    {index + 1}
                  </td>

                  {/* PATIENT */}
                  <td className="p-4">
                    <div className="flex items-center gap-3">

                      <div className="w-9 h-9 rounded-full bg-[#25527E]/10 flex items-center justify-center text-xs font-black text-[#25527E]">
                        {app.patientName[0]}
                      </div>

                      <span className="font-black text-[#25527E]">
                        {app.patientName}
                      </span>

                    </div>
                  </td>

                  <td className="p-4 text-gray-400 font-bold">
                    {app.doctorName}
                  </td>

                  <td className="p-4 text-gray-400 font-bold">
                    {app.date || "—"}
                  </td>

                  <td className="p-4 font-black text-[#25527E]">
                    {app.time}
                  </td>

                  {/* STATUS */}
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-xl text-xs font-black ${getStatusStyle(app.status)}`}>
                      {app.status || "—"}
                    </span>
                  </td>

                  {/* ACTION */}
                  <td className="p-4">
                    <button className="p-2 bg-gray-50 rounded-lg hover:bg-gray-100">
                      <MoreVertical size={16} />
                    </button>
                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center py-16 text-gray-400">
                  لا يوجد نتائج
                </td>
              </tr>
            )}
          </tbody>

        </table>

        {/* FOOTER */}
        <div className="flex justify-between items-center p-5 text-sm text-gray-400 border-t">
          <span>عرض {filteredAppointments.length} نتيجة</span>

          <div className="flex gap-2">
            <button className="px-3 py-1 bg-gray-50 rounded-lg">1</button>
            <button className="px-3 py-1 bg-gray-50 rounded-lg">2</button>
          </div>
        </div>

      </div>

    </div>
  );
}