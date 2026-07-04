import { Mail, Briefcase, ShieldCheck, ChevronLeft, MoreVertical, Award, GraduationCap } from 'lucide-react';

export function DoctorRow({ doc }) {
  return (
    <tr className="hover:bg-blue-50/20 transition-all group">
      <td className="p-6 max-w-lg">
        <div className="flex items-start gap-5">
          <div className="w-14 h-14 shrink-0 rounded-2xl bg-gradient-to-br from-[#F8FAFF] to-[#E0EFFF] flex items-center justify-center text-[#25527E] font-[900] border border-blue-100 text-xl shadow-sm">
            {doc.name ? doc.name[0].toUpperCase() : 'D'}
          </div>
          <div className="flex flex-col gap-1.5 overflow-hidden">
            <span className="font-[900] text-[#25527E] text-lg leading-none">د. {doc.name}</span>
            <span className="text-xs text-gray-400 font-bold flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#1d6ea9]" /> {doc.email}
            </span>
            
            {doc.bio && (
              <div className="mt-3 group/bio relative">
                <div className="flex items-start gap-2 bg-blue-50/40 p-3 rounded-xl border-r-4 border-[#1d6ea9] hover:bg-blue-50 transition-colors cursor-help">
                  <Award className="w-4 h-4 text-[#1d6ea9] shrink-0 mt-0.5" />
                  <p className="text-xs text-[#25527E] font-bold leading-relaxed line-clamp-2 italic">
                    {doc.bio}
                  </p>
                </div>
                
                <div className="absolute z-10 hidden group-hover/bio:block bg-[#1e2130] text-white text-xs p-4 rounded-xl shadow-2xl w-[300px] -top-2 right-full mr-4 border border-gray-700 after:content-[''] after:absolute after:top-5 after:-right-2 after:border-y-8 after:border-y-transparent after:border-l-8 after:border-l-[#1e2130]">
                  <div className="flex items-center gap-2 mb-2 pb-2 border-b border-gray-600">
                    <GraduationCap className="w-4 h-4 text-blue-400" />
                    <span className="font-black text-blue-400 text-[10px]">المؤهلات والإنجازات</span>
                  </div>
                  <p className="leading-relaxed font-medium text-gray-200">
                    {doc.bio}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </td>

      <td className="p-6">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-[#25527E]">
            <Briefcase className="w-4 h-4" />
            <span className="font-[900] text-base">{doc.specialization}</span>
          </div>
          <span className={`text-xs font-black px-3 py-1 rounded-lg w-fit border ${
            doc.department 
            ? "bg-white text-[#1d6ea9] border-blue-100 shadow-sm" 
            : "bg-gray-50 text-gray-400 border-gray-100"
          }`}>
            {doc.department ? `قسم ${doc.department}` : 'العيادات العامة'}
          </span>
        </div>
      </td>

      <td className="p-6">
        <div className="flex flex-col items-center justify-center bg-white w-16 h-16 rounded-2xl border border-gray-100 mx-auto shadow-sm group-hover:border-[#1d6ea9] transition-all">
          <span className="font-[900] text-[#25527E] text-xl">{doc.years_of_experience}</span>
          <span className="text-[10px] text-gray-400 font-black">سنة</span>
        </div>
      </td>

      <td className="p-6">
        <div className="flex items-center gap-2 text-[#25527E] bg-[#F8FAFC] px-4 py-2 rounded-xl border border-gray-100 w-fit font-black text-sm">
          <ShieldCheck className="w-4 h-4 text-green-500" />
          <span className="tabular-nums">#{doc.license_number}</span>
        </div>
      </td>

      <td className="p-6">
        <div className="flex items-center justify-center gap-2">
          <button className="p-3 bg-gray-50 text-[#25527E] rounded-xl hover:bg-[#25527E] hover:text-white transition-all border border-gray-100 shadow-sm" title="تحليل الملف">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button className="p-3 bg-white text-gray-400 rounded-xl hover:bg-gray-100 transition-all border border-gray-50">
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>
      </td>
    </tr>
  );
}