import { Stethoscope, Search } from 'lucide-react';

export function DoctorsHeader({ count, setSearchTerm }) {
  return (
    <div className="bg-white p-8 rounded-[1.5rem] shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
      <div className="flex items-center gap-5">
        <div className="w-14 h-14 bg-[#25527E] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-[#25527E]/20">
          <Stethoscope className="w-7 h-7" />
        </div>
        <div>
          <h1 className="text-2xl font-[900] text-[#25527E]">إدارة الكادر الطبي</h1>
          <p className="text-gray-400 font-bold text-sm">لديك {count} طبيب مسجل حالياً</p>
        </div>
      </div>

      <div className="relative group w-full sm:w-80">
        <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#25527E] transition-colors" />
        <input 
          type="text" 
          placeholder="ابحث عن طبيب، تخصص، أو قسم..."
          className="w-full pr-12 pl-4 py-4 bg-[#F8FAFC] border-none rounded-2xl text-sm focus:ring-2 focus:ring-[#25527E]/10 transition-all font-bold text-[#25527E]"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
    </div>
  );
}