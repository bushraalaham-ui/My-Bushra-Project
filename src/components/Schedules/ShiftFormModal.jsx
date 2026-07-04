import React from 'react';
import { X, Activity, Loader2, CheckCircle2 } from 'lucide-react';

export default function ShiftFormModal({ modalMode, currentShift, setCurrentShift, onClose, onSave, actionLoading }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#25527E]/30 backdrop-blur-sm">
      <div className="bg-white rounded-[2.5rem] w-full max-w-md flex flex-col shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        
        <div className="px-8 py-6 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-xl font-black text-[#25527E]">
            {modalMode === 'add' ? 'إضافة فترة دوام' : 'تعديل الفترة الزمنية'}
          </h3>
          <button onClick={onClose} className="p-2 bg-gray-50 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-8 space-y-6">
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-2">تاريخ الدوام</label>
            <input 
              type="date" 
              value={currentShift.date}
              onChange={(e) => setCurrentShift({...currentShift, date: e.target.value})}
              className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 font-bold text-gray-800 outline-none focus:border-[#25527E] focus:bg-white transition-all"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-2">من الساعة</label>
              <input 
                type="time" 
                value={currentShift.start_time}
                onChange={(e) => setCurrentShift({...currentShift, start_time: e.target.value})}
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 font-bold text-gray-800 outline-none focus:border-[#25527E] focus:bg-white transition-all text-center"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-2">إلى الساعة</label>
              <input 
                type="time" 
                value={currentShift.end_time}
                onChange={(e) => setCurrentShift({...currentShift, end_time: e.target.value})}
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 font-bold text-gray-800 outline-none focus:border-[#25527E] focus:bg-white transition-all text-center"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 mb-2">مدة الجلسة للمريض (بالدقيقة)</label>
            <div className="relative">
              <input 
                type="number" 
                value={currentShift.slot_duration}
                onChange={(e) => setCurrentShift({...currentShift, slot_duration: e.target.value})}
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-5 py-4 font-black text-xl text-center text-[#25527E] outline-none focus:border-[#25527E] focus:bg-white transition-all"
                dir="ltr"
              />
              <Activity className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            </div>
          </div>
        </div>

        <div className="p-6 bg-gray-50 border-t border-gray-100 flex items-center justify-end rounded-b-[2.5rem]">
          <button 
            onClick={onSave}
            disabled={actionLoading}
            className="w-full py-4 rounded-xl font-black text-white bg-[#25527E] hover:bg-[#366A9E] transition-all shadow-lg shadow-blue-900/20 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {actionLoading ? <Loader2 className="animate-spin w-5 h-5" /> : (
              <>
                <CheckCircle2 size={18} />
                {modalMode === 'add' ? 'إضافة واعتماد' : 'حفظ التعديلات'}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}