import React from 'react';
import { Activity, Search, Plus } from 'lucide-react';

export default function ProtocolsHeader({ searchTerm, onSearchChange, onOpenAdd }) {
  return (
    <div className="mb-8 bg-gradient-to-l from-[#25527E] to-[#1a3d5e] p-8 rounded-[2.5rem] shadow-xl relative overflow-hidden flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
      <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
      <div className="flex items-center gap-5 relative z-10">
        <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md border border-white/10 shadow-inner">
          <Activity className="w-8 h-8 text-blue-100" />
        </div>
        <div>
          <h1 className="text-3xl font-black text-white mb-2">مكتبة البروتوكولات العلاجية</h1>
          <p className="text-blue-100/80 text-sm font-semibold">إدارة الخطط العلاجية، الأدوية، وجرعات الأورام المعتمدة في المركز</p>
        </div>
      </div>
      <div className="flex w-full lg:w-auto items-center gap-4 relative z-10">
        <div className="relative w-full lg:w-80">
          <input 
            type="text" placeholder="ابحث باسم البروتوكول أو التشخيص..." 
            value={searchTerm} onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-white/10 border border-white/20 text-white placeholder-blue-200/70 rounded-2xl py-3.5 pr-12 pl-4 text-sm outline-none focus:bg-white/20 focus:border-white/40 transition-all backdrop-blur-sm font-semibold"
          />
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-200/70" />
        </div>
        <button onClick={onOpenAdd} className="bg-white text-[#25527E] hover:bg-gray-50 px-6 py-3.5 rounded-2xl font-black flex items-center gap-2 transition-all shadow-lg hover:shadow-xl shrink-0">
          <Plus size={18} /> <span className="hidden sm:inline">إضافة بروتوكول</span>
        </button>
      </div>
    </div>
  );
}