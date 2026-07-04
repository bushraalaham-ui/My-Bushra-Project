import React from 'react';
import { X, FileText, Edit2, Save, Info, ShieldAlert, Calendar, Loader2 } from 'lucide-react';

export default function ProtocolFormModal({ mode, currentProtocol, setCurrentProtocol, onClose, onSave, actionLoading }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#25527E]/30 backdrop-blur-sm">
      <div className="bg-white rounded-[2.5rem] w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        
        <div className="bg-gray-50 px-8 py-6 border-b border-gray-100 flex items-center justify-between shrink-0 rounded-t-[2.5rem]">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#25527E] text-white">
              {mode === 'add' ? <FileText size={20} /> : <Edit2 size={20} />}
            </div>
            <h3 className="text-xl font-black text-[#25527E]">{mode === 'add' ? 'إضافة بروتوكول جديد' : 'تعديل بيانات البروتوكول'}</h3>
          </div>
          <button onClick={onClose} className="p-2 bg-white text-gray-400 hover:text-red-500 rounded-full transition-all"><X size={20} /></button>
        </div>
        
        <div className="p-8 overflow-y-auto space-y-8 custom-scrollbar">
          {/* Section 1 */}
          <div className="space-y-4">
            <h4 className="text-sm font-black text-[#25527E] flex items-center gap-2 border-b border-gray-100 pb-2"><Info size={16} /> 1. المعلومات الأساسية</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-2">اسم البروتوكول</label>
                <input type="text" value={currentProtocol.name} onChange={(e) => setCurrentProtocol({...currentProtocol, name: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 outline-none focus:border-[#25527E]" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-2">نوع المرض المستهدف</label>
                <input type="text" value={currentProtocol.disease_type} onChange={(e) => setCurrentProtocol({...currentProtocol, disease_type: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 outline-none focus:border-[#25527E]" />
              </div>
            </div>
          </div>

          {/* Section 2 */}
          <div className="space-y-4">
            <h4 className="text-sm font-black text-[#25527E] flex items-center gap-2 border-b border-gray-100 pb-2"><Calendar size={16} /> 2. الجدولة الزمنية والهدف</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-2">الهدف العلاجي</label>
                <select value={currentProtocol.therapeutic_intent} onChange={(e) => setCurrentProtocol({...currentProtocol, therapeutic_intent: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 outline-none focus:border-[#25527E]">
                  <option value="curative">علاجي (Curative)</option>
                  <option value="palliative">تلطيفي (Palliative)</option>
                  <option value="adjuvant">وقائي (Adjuvant)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-2">عدد الدورات المقترح</label>
                <input type="number" value={currentProtocol.suggested_number_of_cycles} onChange={(e) => setCurrentProtocol({...currentProtocol, suggested_number_of_cycles: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 outline-none focus:border-[#25527E]" dir="ltr" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-2">طول الدورة (الأيام)</label>
                <input type="number" value={currentProtocol.cycle_length_days} onChange={(e) => setCurrentProtocol({...currentProtocol, cycle_length_days: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 outline-none focus:border-[#25527E]" dir="ltr" />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-2">أيام الإعطاء</label>
                <input type="text" value={currentProtocol.administration_days} onChange={(e) => setCurrentProtocol({...currentProtocol, administration_days: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 outline-none focus:border-[#25527E]" placeholder="مثال: اليوم 1 و 8" />
              </div>
            </div>
          </div>

          {/* Section 3 */}
          <div className="space-y-4">
            <h4 className="text-sm font-black text-[#25527E] flex items-center gap-2 border-b border-gray-100 pb-2"><ShieldAlert size={16} /> 3. الإرشادات والتحضيرات</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-2">الأدوية التحضيرية (Pre-medications)</label>
                <textarea value={currentProtocol.pre_medications} onChange={(e) => setCurrentProtocol({...currentProtocol, pre_medications: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-sm text-gray-800 outline-none focus:border-[#25527E] resize-none h-24"></textarea>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-500 mb-2">التحاليل الإلزامية (Mandatory Tests)</label>
                <textarea value={currentProtocol.mandatory_tests} onChange={(e) => setCurrentProtocol({...currentProtocol, mandatory_tests: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-sm text-gray-800 outline-none focus:border-[#25527E] resize-none h-24"></textarea>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 bg-gray-50 border-t border-gray-100 flex items-center justify-end gap-3 shrink-0 rounded-b-[2.5rem]">
          <button onClick={onClose} className="px-6 py-3 rounded-xl font-bold text-gray-500 hover:bg-gray-200">إلغاء</button>
          <button disabled={actionLoading} onClick={onSave} className="px-8 py-3 rounded-xl font-black text-white bg-[#25527E] hover:bg-blue-800 flex items-center gap-2 disabled:opacity-70">
            {actionLoading ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />} حفظ البروتوكول
          </button>
        </div>
      </div>
    </div>
  );
}