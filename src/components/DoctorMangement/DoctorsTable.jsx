import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DoctorRow } from './DoctorRow';

export function DoctorsTable({ doctors }) {
  return (
    <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-right border-collapse">
          <thead>
            <tr className="border-b border-gray-50 bg-[#F8FAFC]/50 text-[#4A7299]">
              <th className="p-6 font-black text-sm uppercase">الطبيب والتفاصيل</th>
              <th className="p-6 font-black text-sm uppercase">التخصص والقسم</th>
              <th className="p-6 font-black text-sm uppercase text-center">الخبرة</th>
              <th className="p-6 font-black text-sm uppercase">الترخيص</th>
              <th className="p-6 font-black text-sm uppercase text-center">الإجراء</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {doctors.map((doc) => (
              <DoctorRow key={doc.id} doc={doc} />
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-6 bg-white flex justify-between items-center border-t border-gray-50">
        <p className="text-sm font-bold text-gray-400">إجمالي كادر الرواد: {doctors.length} طبيب</p>
        <div className="flex items-center gap-2">
          <button className="p-2 bg-white border border-gray-100 rounded-lg text-gray-400 hover:text-[#25527E] transition-all cursor-not-allowed">
            <ChevronRight className="w-4 h-4" />
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#25527E] text-white text-xs font-black shadow-md shadow-[#25527E]/20">1</button>
          <button className="p-2 bg-white border border-gray-100 rounded-lg text-gray-400 hover:text-[#25527E] transition-all">
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}