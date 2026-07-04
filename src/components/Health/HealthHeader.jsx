import { Sparkles, Plus } from 'lucide-react';
import { HealthTabs } from './HealthTabs';

export const HealthHeader = ({ state, actions }) => (
  <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
    <div className="flex items-center gap-5">
      <div className="w-14 h-20 bg-[#25527E] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-[#25527E]/20">
        <Sparkles className="w-7 h-7" />
      </div>
      <div>
        <h1 className="text-2xl font-[900] text-[#25527E]">مركز إدارة المحتوى</h1>
        <p className="text-gray-400 font-bold text-sm">بث النصائح والدعم النفسي | عيادة الرواد</p>
      </div>
    </div>

    <HealthTabs state={state} actions={actions} />

    <button 
      onClick={() => {
        actions.setContentType(null); 
        actions.handleOpenAddModal();
      }}
      className="bg-[#25527E] text-white px-8 py-4 rounded-2xl font-black flex items-center gap-3 hover:bg-[#1a3a5a] transition-all active:scale-95 shadow-lg shadow-[#25527E]/20"
    >
      <Plus className="w-5 h-5" /> إضافة محتوى جديد
    </button>
  </div>
);