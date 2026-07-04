import React from 'react';
import { X, Pill, Save, Loader2 } from 'lucide-react';

export default function DrugFormModal({ mode, currentDrug, setCurrentDrug, onClose, onSave, actionLoading }) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-[2.5rem] w-full max-w-md shadow-2xl animate-in zoom-in-95 duration-200">
        <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-black text-[#25527E] flex items-center gap-2"><Pill size={18} /> {mode === 'add' ? 'إضافة دواء للبروتوكول' : 'تعديل الدواء'}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-red-500"><X size={20} /></button>
        </div>
        
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-2">اسم الدواء</label>
            <input type="text" value={currentDrug.name} onChange={(e) => setCurrentDrug({...currentDrug, name: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 outline-none focus:border-[#25527E]" dir="ltr" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-2">الجرعة</label>
              <input type="text" value={currentDrug.dose} onChange={(e) => setCurrentDrug({...currentDrug, dose: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 outline-none focus:border-[#25527E]" dir="ltr" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-2">الوحدة</label>
              <select value={currentDrug.dose_basis} onChange={(e) => setCurrentDrug({...currentDrug, dose_basis: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 outline-none focus:border-[#25527E]" dir="ltr">
                <option value="mg">mg</option>
                <option value="mg/m²">mg/m²</option>
                <option value="mg/kg">mg/kg</option>
                <option value="mcg">mcg</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-2">طريقة الإعطاء</label>
            <select value={currentDrug.route} onChange={(e) => setCurrentDrug({...currentDrug, route: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 outline-none focus:border-[#25527E]" dir="ltr">
              <option value="Oral">Oral (فموي)</option>
              <option value="IV">IV (وريدي)</option>
              <option value="SC">SC (تحت الجلد)</option>
              <option value="IM">IM (عضلي)</option>
            </select>
          </div>
        </div>

        <div className="p-5 border-t border-gray-100 flex justify-end">
          <button disabled={actionLoading} onClick={onSave} className="w-full py-3 rounded-xl font-black text-white bg-[#25527E] hover:bg-blue-800 flex items-center justify-center gap-2 disabled:opacity-70">
            {actionLoading ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />} حفظ الدواء
          </button>
        </div>
      </div>
    </div>
  );
}