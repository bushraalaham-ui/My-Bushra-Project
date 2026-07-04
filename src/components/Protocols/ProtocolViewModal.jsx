// import React from 'react';
// import { X, Syringe, Plus, Edit2, Trash2 } from 'lucide-react';

// export default function ProtocolViewModal({ protocol, onClose, onOpenDrugAdd, onOpenDrugEdit, onDeleteDrug }) {
//   return (
//     <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-[#25527E]/30 backdrop-blur-sm">
//       <div className="bg-white rounded-[2.5rem] w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        
//         <div className="bg-gradient-to-l from-[#25527E] to-[#1a3d5e] px-8 py-8 shrink-0 rounded-t-[2.5rem] text-white relative">
//           <button onClick={onClose} className="absolute top-6 left-6 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-all"><X size={20} /></button>
//           <h2 className="text-3xl font-black mb-2 text-white">{protocol.name}</h2>
//           <p className="text-blue-200 font-semibold">{protocol.disease_type} - {protocol.therapeutic_intent}</p>
//         </div>
        
//         <div className="p-8 overflow-y-auto space-y-8 bg-[#F8FAFC] custom-scrollbar rounded-b-[2.5rem]">
//           <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
//             <div className="flex items-center justify-between mb-6">
//               <h3 className="text-lg font-black text-[#25527E] flex items-center gap-2"><Syringe className="text-blue-500" /> الأدوية والجرعات المدرجة</h3>
//               <button onClick={onOpenDrugAdd} className="bg-green-50 text-[#10B981] hover:bg-green-100 px-4 py-2 rounded-xl font-bold flex items-center gap-2 text-sm transition-colors">
//                 <Plus size={16} /> إضافة دواء للبروتوكول
//               </button>
//             </div>

//             <div className="space-y-3">
//               {protocol.drugs?.length > 0 ? protocol.drugs.map((drug) => (
//                 <div key={drug.id} className="flex items-center justify-between p-4 bg-gray-50 border border-gray-100 rounded-2xl hover:border-[#25527E]/30 transition-colors group">
//                   <div>
//                     <h4 className="font-black text-gray-800 text-lg mb-1" dir="ltr">{drug.name}</h4>
//                     <div className="flex gap-4 text-xs font-bold text-gray-500">
//                       <span>الجرعة: <strong className="text-[#25527E]" dir="ltr">{drug.dose} {drug.dose_basis}</strong></span>
//                       <span>طريقة الإعطاء: <strong dir="ltr">{drug.route}</strong></span>
//                     </div>
//                   </div>
//                   <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
//                     <button onClick={() => onOpenDrugEdit(drug)} className="p-2 bg-white text-blue-600 hover:bg-blue-50 rounded-lg shadow-sm"><Edit2 size={16} /></button>
//                     <button onClick={() => onDeleteDrug(drug)} className="p-2 bg-white text-red-500 hover:bg-red-50 rounded-lg shadow-sm"><Trash2 size={16} /></button>                  </div>
//                 </div>
//               )) : (
//                 <div className="text-center p-6 bg-gray-50 rounded-2xl text-gray-400 font-bold border border-dashed border-gray-200">
//                   لا يوجد أدوية مدرجة بعد في هذا البروتوكول.
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }



import React from 'react';
import { 
  X, Syringe, Plus, Edit2, Trash2, 
  Calendar, Activity, ClipboardList, ShieldAlert, Clock 
} from 'lucide-react';

export default function ProtocolViewModal({ protocol, onClose, onOpenDrugAdd, onOpenDrugEdit, onDeleteDrug }) {
  const getIntentText = (intent) => {
    const intents = {
      curative: 'علاجي (Curative)',
      palliative: 'تلطيفي (Palliative)',
      adjuvant: 'وقائي (Adjuvant)'
    };
    return intents[intent] || intent;
  };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-[#25527E]/30 backdrop-blur-sm">
      <div className="bg-white rounded-[2.5rem] w-full max-w-4xl max-[90vh] flex flex-col shadow-2xl animate-in fade-in zoom-in-95 duration-200 overflow-hidden">
        
        {/* القسم العلوي: العنوان والملخص */}
        <div className="bg-gradient-to-l from-[#25527E] to-[#1a3d5e] px-8 py-8 shrink-0 text-white relative">
          <button onClick={onClose} className="absolute top-6 left-6 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-all">
            <X size={20} />
          </button>
          <div className="flex items-center gap-3 mb-2">
            <span className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-lg text-[10px] font-bold border border-white/10 uppercase tracking-wider">
              {protocol.disease_type}
            </span>
          </div>
          <h2 className="text-3xl font-black mb-1 text-white">{protocol.name}</h2>
          <p className="text-blue-200/80 font-bold text-sm">
            الهدف: {getIntentText(protocol.therapeutic_intent)}
          </p>
        </div>
        
        <div className="p-8 overflow-y-auto space-y-6 bg-[#F8FAFC] custom-scrollbar">
          
          {/* القسم الأول: الجدولة الزمنية (جديد) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                <Calendar size={20} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase">إجمالي الدورات</p>
                <p className="font-black text-[#25527E]">{protocol.suggested_number_of_cycles} دورات</p>
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
              <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl">
                <Clock size={20} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase">طول الدورة</p>
                <p className="font-black text-[#25527E]">{protocol.cycle_length_days} يوماً</p>
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                <Activity size={20} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase">أيام الإعطاء</p>
                <p className="font-black text-[#25527E]">{protocol.administration_days || 'غير محدد'}</p>
              </div>
            </div>
          </div>

          {/* القسم الثاني: التحضيرات والتحاليل (جديد) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-5 rounded-[1.5rem] border border-gray-100 shadow-sm">
              <h4 className="text-xs font-black text-[#25527E] mb-3 flex items-center gap-2">
                <ShieldAlert size={16} className="text-orange-500" /> الأدوية التحضيرية (Pre-meds)
              </h4>
              <p className="text-sm text-gray-600 font-semibold leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-100">
                {protocol.pre_medications || 'لا توجد ملاحظات للأدوية التحضيرية.'}
              </p>
            </div>

            <div className="bg-white p-5 rounded-[1.5rem] border border-gray-100 shadow-sm">
              <h4 className="text-xs font-black text-[#25527E] mb-3 flex items-center gap-2">
                <ClipboardList size={16} className="text-blue-500" /> التحاليل الإلزامية
              </h4>
              <p className="text-sm text-gray-600 font-semibold leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-100">
                {protocol.mandatory_tests || 'لا توجد تحاليل إلزامية محددة.'}
              </p>
            </div>
          </div>

          {/* القسم الثالث: الأدوية والجرعات */}
          <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-black text-[#25527E] flex items-center gap-2">
                <Syringe className="text-blue-500" /> الأدوية والجرعات المدرجة
              </h3>
              <button 
                onClick={onOpenDrugAdd} 
                className="bg-green-50 text-[#10B981] hover:bg-green-100 px-4 py-2 rounded-xl font-bold flex items-center gap-2 text-sm transition-colors"
              >
                <Plus size={16} /> إضافة دواء للبروتوكول
              </button>
            </div>

            <div className="space-y-3">
              {protocol.drugs?.length > 0 ? protocol.drugs.map((drug) => (
                <div key={drug.id} className="flex items-center justify-between p-4 bg-gray-50 border border-gray-100 rounded-2xl hover:border-[#25527E]/30 transition-colors group">
                  <div>
                    <h4 className="font-black text-[#25527E] text-lg mb-1" dir="ltr">{drug.name}</h4>
                    <div className="flex gap-4 text-xs font-bold text-gray-500">
                      <span>الجرعة: <strong className="text-[#25527E]" dir="ltr">{drug.dose} {drug.dose_basis}</strong></span>
                      <span>طريقة الإعطاء: <strong dir="ltr">{drug.route}</strong></span>
                    </div>
                  </div>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => onOpenDrugEdit(drug)} 
                      className="p-2 bg-white text-blue-600 hover:bg-blue-50 rounded-lg shadow-sm border border-gray-100"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button 
                      onClick={() => onDeleteDrug(drug)} 
                      className="p-2 bg-white text-red-500 hover:bg-red-50 rounded-lg shadow-sm border border-gray-100"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              )) : (
                <div className="text-center p-10 bg-gray-50 rounded-2xl text-gray-400 font-bold border border-dashed border-gray-200">
                  لا يوجد أدوية مدرجة بعد في هذا البروتوكول.
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}