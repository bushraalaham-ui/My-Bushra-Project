// import React, { useState, useMemo } from 'react';
// import { 
//   Search, Plus, Edit2, Trash2, Activity, 
//   FileText, X, Syringe, Calendar, Info, 
//   ShieldAlert, Pill, Save, AlertCircle
// } from 'lucide-react';

// export  function TreatmentProtocols() {
//   // === State Management ===
//   const [searchTerm, setSearchTerm] = useState('');
//   const [isDialogOpen, setIsDialogOpen] = useState(false);
//   const [dialogMode, setDialogMode] = useState('add'); // 'add', 'edit', 'view'
  
//   // بيانات مبدئية لبروتوكولات الأورام
//   const [protocols, setProtocols] = useState([
//     { 
//       id: 1, 
//       name: 'بروتوكول AC', 
//       cancerType: 'سرطان الثدي',
//       intent: 'وقائي (Adjuvant)',
//       cycles: 4,
//       cycleLength: 21,
//       drugs: [
//         { id: 101, name: 'Doxorubicin', baseDose: 60, unit: 'mg/m²', route: 'IV (تسريب وريدي)' },
//         { id: 102, name: 'Cyclophosphamide', baseDose: 600, unit: 'mg/m²', route: 'IV (تسريب وريدي)' }
//       ],
//       instructions: 'مراقبة وظائف القلب (ECHO) قبل البدء. إعطاء مضادات إقياء قوية قبل الجرعة.'
//     },
//     { 
//       id: 2, 
//       name: 'بروتوكول FOLFOX-6', 
//       cancerType: 'سرطان القولون والمستقيم',
//       intent: 'علاجي (Curative)',
//       cycles: 12,
//       cycleLength: 14,
//       drugs: [
//         { id: 201, name: 'Oxaliplatin', baseDose: 85, unit: 'mg/m²', route: 'IV (تسريب وريدي)' },
//         { id: 202, name: 'Leucovorin', baseDose: 400, unit: 'mg/m²', route: 'IV (تسريب وريدي)' },
//         { id: 203, name: 'Fluorouracil (5-FU)', baseDose: 400, unit: 'mg/m²', route: 'IV (حقن مباشر)' }
//       ],
//       instructions: 'مراقبة اعتلال الأعصاب المحيطية بسبب الأوكساليبلاتين. تجنب المشروبات الباردة.'
//     }
//   ]);

//   // النموذج الافتراضي لبروتوكول جديد
//   const emptyProtocol = {
//     name: '', cancerType: '', intent: 'علاجي (Curative)', cycles: '', cycleLength: '',
//     drugs: [{ id: Date.now(), name: '', baseDose: '', unit: 'mg/m²', route: 'IV (تسريب وريدي)' }],
//     instructions: ''
//   };

//   const [currentProtocol, setCurrentProtocol] = useState(emptyProtocol);

//   // === Filtering ===
//   const filteredProtocols = useMemo(() => {
//     return protocols.filter(p => 
//       p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       p.cancerType.includes(searchTerm)
//     );
//   }, [protocols, searchTerm]);

//   // === Handlers ===
//   const openDialog = (mode, protocol = null, e = null) => {
//     if (e) e.stopPropagation();
//     setDialogMode(mode);
//     setCurrentProtocol(protocol ? JSON.parse(JSON.stringify(protocol)) : emptyProtocol);
//     setIsDialogOpen(true);
//   };

//   const handleDelete = (e, id) => {
//     e.stopPropagation();
//     if (window.confirm('هل أنت متأكد من حذف هذا البروتوكول نهائياً؟')) {
//       setProtocols(protocols.filter(p => p.id !== id));
//     }
//   };

//   const handleSave = () => {
//     if (!currentProtocol.name || currentProtocol.drugs.length === 0) {
//       alert("يرجى إدخال اسم البروتوكول ودواء واحد على الأقل.");
//       return;
//     }

//     if (dialogMode === 'add') {
//       setProtocols([...protocols, { ...currentProtocol, id: Date.now() }]);
//     } else {
//       setProtocols(protocols.map(p => p.id === currentProtocol.id ? currentProtocol : p));
//     }
//     setIsDialogOpen(false);
//   };

//   // --- Dynamic Drugs Handlers ---
//   const addDrug = () => {
//     setCurrentProtocol({
//       ...currentProtocol,
//       drugs: [...currentProtocol.drugs, { id: Date.now(), name: '', baseDose: '', unit: 'mg/m²', route: 'IV (تسريب وريدي)' }]
//     });
//   };

//   const removeDrug = (drugId) => {
//     setCurrentProtocol({
//       ...currentProtocol,
//       drugs: currentProtocol.drugs.filter(d => d.id !== drugId)
//     });
//   };

//   const updateDrug = (drugId, field, value) => {
//     setCurrentProtocol({
//       ...currentProtocol,
//       drugs: currentProtocol.drugs.map(d => d.id === drugId ? { ...d, [field]: value } : d)
//     });
//   };

//   return (
//     <div className="min-h-screen bg-[#F8FAFC] p-4 lg:p-8 font-['Cairo'] relative" dir="rtl">
      
//       {/* === Header Box (Hero Section) === */}
//       <div className="mb-8 bg-gradient-to-l from-[#25527E] to-[#1a3d5e] p-8 rounded-[2.5rem] shadow-xl relative overflow-hidden flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
//         <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
        
//         <div className="flex items-center gap-5 relative z-10">
//           <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md border border-white/10 shadow-inner">
//             <Activity className="w-8 h-8 text-blue-100" />
//           </div>
//           <div>
//             <h1 className="text-3xl font-black text-white mb-2">مكتبة البروتوكولات العلاجية</h1>
//             <p className="text-blue-100/80 text-sm font-semibold">إدارة الخطط العلاجية، الأدوية، وجرعات الأورام المعتمدة في المركز</p>
//           </div>
//         </div>

//         <div className="flex w-full lg:w-auto items-center gap-4 relative z-10">
//           <div className="relative w-full lg:w-80">
//             <input 
//               type="text" 
//               placeholder="ابحث باسم البروتوكول أو التشخيص..." 
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="w-full bg-white/10 border border-white/20 text-white placeholder-blue-200/70 rounded-2xl py-3.5 pr-12 pl-4 text-sm outline-none focus:bg-white/20 focus:border-white/40 transition-all backdrop-blur-sm font-semibold"
//             />
//             <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-200/70" />
//           </div>
//           <button 
//             onClick={() => openDialog('add')}
//             className="bg-white text-[#25527E] hover:bg-gray-50 px-6 py-3.5 rounded-2xl font-black flex items-center gap-2 transition-all shadow-lg hover:shadow-xl shrink-0"
//           >
//             <Plus size={18} />
//             <span className="hidden sm:inline">إضافة بروتوكول</span>
//           </button>
//         </div>
//       </div>

//       {/* === Protocols Grid === */}
//       <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//         {filteredProtocols.map((protocol) => (
//           <div 
//             key={protocol.id}
//             onClick={() => openDialog('view', protocol)}
//             className="group bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:shadow-blue-900/5 hover:border-blue-100 transition-all cursor-pointer relative overflow-hidden flex flex-col h-full"
//           >
//             {/* Decorative Top Line */}
//             <div className="absolute top-0 right-0 w-full h-1.5 bg-gradient-to-r from-transparent to-[#25527E] opacity-0 group-hover:opacity-100 transition-opacity"></div>

//             {/* Header: Name & Actions */}
//             <div className="flex justify-between items-start mb-5">
//               <div>
//                 <span className="inline-block px-3 py-1 bg-blue-50 text-[#25527E] font-bold text-[10px] rounded-lg mb-2">
//                   {protocol.cancerType}
//                 </span>
//                 <h3 className="text-xl font-black text-gray-800 group-hover:text-[#25527E] transition-colors line-clamp-1">
//                   {protocol.name}
//                 </h3>
//               </div>
//               <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
//                 <button onClick={(e) => openDialog('edit', protocol, e)} className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors">
//                   <Edit2 size={16} />
//                 </button>
//                 <button onClick={(e) => handleDelete(e, protocol.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors">
//                   <Trash2 size={16} />
//                 </button>
//               </div>
//             </div>

//             {/* Drugs Summary */}
//             <div className="flex-1 mb-5">
//               <p className="text-xs font-bold text-gray-400 mb-3 flex items-center gap-1.5">
//                 <Pill size={14} />
//                 تركيبة الأدوية ({protocol.drugs.length})
//               </p>
//               <div className="flex flex-wrap gap-2">
//                 {protocol.drugs.map((drug, idx) => (
//                   <span key={idx} className="px-2.5 py-1.5 bg-gray-50 border border-gray-100 text-gray-600 text-xs font-semibold rounded-lg flex items-center gap-1">
//                     <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
//                     {drug.name}
//                   </span>
//                 ))}
//               </div>
//             </div>

//             {/* Footer: Schedule Info */}
//             <div className="pt-4 border-t border-gray-50 flex items-center justify-between text-xs font-bold text-gray-500">
//               <div className="flex items-center gap-1.5">
//                 <Calendar size={14} className="text-[#25527E]" />
//                 {protocol.cycles} دورات
//               </div>
//               <div className="flex items-center gap-1.5 bg-gray-50 px-3 py-1 rounded-lg">
//                 <Activity size={14} className="text-[#10B981]" />
//                 كل {protocol.cycleLength} يوماً
//               </div>
//             </div>
//           </div>
//         ))}
        
//         {filteredProtocols.length === 0 && (
//           <div className="col-span-full py-12 flex flex-col items-center justify-center text-gray-400 bg-white rounded-[2rem] border border-dashed border-gray-200">
//             <FileText size={48} className="mb-4 opacity-20" />
//             <p className="font-bold text-lg">لا توجد بروتوكولات مطابقة</p>
//             <p className="text-sm">جرب البحث بكلمات أخرى أو أضف بروتوكولاً جديداً</p>
//           </div>
//         )}
//       </div>

//       {/* === The Smart Dialog (Add/Edit/View) === */}
//       {isDialogOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#25527E]/30 backdrop-blur-sm">
//           <div className="bg-white rounded-[2.5rem] w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            
//             {/* Modal Header */}
//             <div className="bg-gray-50 px-8 py-6 border-b border-gray-100 flex items-center justify-between shrink-0 rounded-t-[2.5rem]">
//               <div className="flex items-center gap-3">
//                 <div className={`p-2.5 rounded-xl ${dialogMode === 'view' ? 'bg-blue-100 text-blue-600' : 'bg-[#25527E] text-white'}`}>
//                   {dialogMode === 'view' ? <FileText size={20} /> : <Edit2 size={20} />}
//                 </div>
//                 <div>
//                   <h3 className="text-xl font-black text-[#25527E]">
//                     {dialogMode === 'add' ? 'إضافة بروتوكول جديد' : dialogMode === 'edit' ? 'تعديل البروتوكول' : 'تفاصيل البروتوكول العلاجي'}
//                   </h3>
//                   <p className="text-xs font-bold text-gray-400 mt-1">
//                     {dialogMode === 'view' ? 'عرض السجل الطبي الشامل للبروتوكول' : 'يرجى تعبئة كافة الحقول الطبية بدقة'}
//                   </p>
//                 </div>
//               </div>
//               <button onClick={() => setIsDialogOpen(false)} className="p-2 bg-white text-gray-400 hover:text-red-500 rounded-full shadow-sm hover:shadow transition-all border border-gray-100">
//                 <X size={20} />
//               </button>
//             </div>
            
//             {/* Modal Body (Scrollable) */}
//             <div className="p-8 overflow-y-auto space-y-8 custom-scrollbar">
              
//               {/* Section 1: Basic Info */}
//               <div className="space-y-4">
//                 <h4 className="text-sm font-black text-[#25527E] flex items-center gap-2 border-b border-gray-100 pb-2">
//                   <Info size={16} /> 1. المعلومات الأساسية
//                 </h4>
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                   <div className="md:col-span-2">
//                     <label className="block text-xs font-bold text-gray-500 mb-2">اسم البروتوكول</label>
//                     <input 
//                       type="text" 
//                       value={currentProtocol.name}
//                       readOnly={dialogMode === 'view'}
//                       onChange={(e) => setCurrentProtocol({...currentProtocol, name: e.target.value})}
//                       className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 outline-none focus:border-[#25527E] focus:bg-white read-only:opacity-70"
//                       placeholder="مثال: FOLFOX-6"
//                     />
//                   </div>
//                   <div>
//                     <label className="block text-xs font-bold text-gray-500 mb-2">نوع السرطان المستهدف</label>
//                     <input 
//                       type="text" 
//                       value={currentProtocol.cancerType}
//                       readOnly={dialogMode === 'view'}
//                       onChange={(e) => setCurrentProtocol({...currentProtocol, cancerType: e.target.value})}
//                       className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 outline-none focus:border-[#25527E] focus:bg-white read-only:opacity-70"
//                       placeholder="مثال: سرطان القولون"
//                     />
//                   </div>
//                 </div>
//               </div>

//               {/* Section 2: Drugs (Dynamic) */}
//               <div className="space-y-4">
//                 <div className="flex items-center justify-between border-b border-gray-100 pb-2">
//                   <h4 className="text-sm font-black text-[#25527E] flex items-center gap-2">
//                     <Syringe size={16} /> 2. الأدوية والجرعات
//                   </h4>
//                   {dialogMode !== 'view' && (
//                     <button onClick={addDrug} className="text-xs font-bold text-[#10B981] bg-green-50 px-3 py-1.5 rounded-lg flex items-center gap-1 hover:bg-green-100 transition-colors">
//                       <Plus size={14} /> إضافة دواء
//                     </button>
//                   )}
//                 </div>
                
//                 <div className="space-y-3">
//                   {currentProtocol.drugs.map((drug, index) => (
//                     <div key={drug.id} className="bg-white border border-gray-200 rounded-2xl p-4 flex flex-col md:flex-row gap-3 items-start md:items-end relative group">
                      
//                       {dialogMode !== 'view' && currentProtocol.drugs.length > 1 && (
//                          <button onClick={() => removeDrug(drug.id)} className="absolute top-2 left-2 p-1.5 bg-red-50 text-red-400 hover:text-red-600 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
//                            <X size={14} />
//                          </button>
//                       )}

//                       <div className="flex-1 w-full">
//                         <label className="block text-[10px] font-bold text-gray-400 mb-1">اسم العقار (Drug Name)</label>
//                         <input type="text" value={drug.name} readOnly={dialogMode === 'view'} onChange={(e) => updateDrug(drug.id, 'name', e.target.value)} className="w-full bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 font-bold text-sm outline-none focus:border-[#25527E] read-only:opacity-70" placeholder="مثال: Doxorubicin" dir="ltr" />
//                       </div>
                      
//                       <div className="w-full md:w-32">
//                         <label className="block text-[10px] font-bold text-gray-400 mb-1">الجرعة (Dose)</label>
//                         <input type="number" value={drug.baseDose} readOnly={dialogMode === 'view'} onChange={(e) => updateDrug(drug.id, 'baseDose', e.target.value)} className="w-full bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 font-bold text-sm outline-none focus:border-[#25527E] text-center read-only:opacity-70" placeholder="0" dir="ltr" />
//                       </div>

//                       <div className="w-full md:w-32">
//                         <label className="block text-[10px] font-bold text-gray-400 mb-1">الوحدة (Unit)</label>
//                         <select disabled={dialogMode === 'view'} value={drug.unit} onChange={(e) => updateDrug(drug.id, 'unit', e.target.value)} className="w-full bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 font-bold text-sm outline-none focus:border-[#25527E] disabled:opacity-70 appearance-none" dir="ltr">
//                           <option value="mg/m²">mg/m² (BSA)</option>
//                           <option value="mg/kg">mg/kg (Weight)</option>
//                           <option value="Flat">Flat Dose</option>
//                         </select>
//                       </div>

//                       <div className="w-full md:w-40">
//                         <label className="block text-[10px] font-bold text-gray-400 mb-1">طريقة الإعطاء (Route)</label>
//                         <select disabled={dialogMode === 'view'} value={drug.route} onChange={(e) => updateDrug(drug.id, 'route', e.target.value)} className="w-full bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 font-bold text-sm outline-none focus:border-[#25527E] disabled:opacity-70 appearance-none">
//                           <option value="IV (تسريب وريدي)">IV (تسريب وريدي)</option>
//                           <option value="IV (حقن مباشر)">IV (حقن مباشر)</option>
//                           <option value="Oral (فموي)">Oral (فموي)</option>
//                           <option value="SC (تحت الجلد)">SC (تحت الجلد)</option>
//                         </select>
//                       </div>

//                     </div>
//                   ))}
//                   {currentProtocol.drugs.length === 0 && (
//                     <div className="text-center p-4 bg-red-50 text-red-500 rounded-xl text-sm font-bold border border-red-100">
//                       يجب إضافة دواء واحد على الأقل للبروتوكول.
//                     </div>
//                   )}
//                 </div>
//               </div>

//               {/* Section 3: Scheduling */}
//               <div className="space-y-4">
//                 <h4 className="text-sm font-black text-[#25527E] flex items-center gap-2 border-b border-gray-100 pb-2">
//                   <Calendar size={16} /> 3. الجدولة الزمنية
//                 </h4>
//                 <div className="grid grid-cols-2 gap-4">
//                   <div>
//                     <label className="block text-xs font-bold text-gray-500 mb-2">إجمالي عدد الدورات (Cycles)</label>
//                     <input type="number" value={currentProtocol.cycles} readOnly={dialogMode === 'view'} onChange={(e) => setCurrentProtocol({...currentProtocol, cycles: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 outline-none focus:border-[#25527E] read-only:opacity-70 text-center" placeholder="مثال: 6" dir="ltr" />
//                   </div>
//                   <div>
//                     <label className="block text-xs font-bold text-gray-500 mb-2">طول الدورة بالأيام (Cycle Length)</label>
//                     <div className="relative">
//                       <input type="number" value={currentProtocol.cycleLength} readOnly={dialogMode === 'view'} onChange={(e) => setCurrentProtocol({...currentProtocol, cycleLength: e.target.value})} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-gray-800 outline-none focus:border-[#25527E] text-center read-only:opacity-70" placeholder="مثال: 21" dir="ltr" />
//                       <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400">أيام</span>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Section 4: Instructions */}
//               <div className="space-y-4">
//                 <h4 className="text-sm font-black text-[#25527E] flex items-center gap-2 border-b border-gray-100 pb-2">
//                   <ShieldAlert size={16} /> 4. الإرشادات والتحضيرات
//                 </h4>
//                 <div>
//                   <textarea 
//                     value={currentProtocol.instructions}
//                     readOnly={dialogMode === 'view'}
//                     onChange={(e) => setCurrentProtocol({...currentProtocol, instructions: e.target.value})}
//                     className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-bold text-sm text-gray-800 outline-none focus:border-[#25527E] resize-none h-28 read-only:opacity-70"
//                     placeholder="اكتب هنا التحاليل المطلوبة قبل الجرعة، الأدوية التحضيرية (Pre-medications)، أو ملاحظات تعديل الجرعة..."
//                   ></textarea>
//                 </div>
//               </div>

//             </div>

//             {/* Modal Footer */}
//             <div className="p-6 bg-gray-50 border-t border-gray-100 flex items-center justify-end gap-3 shrink-0 rounded-b-[2.5rem]">
//               <button 
//                 onClick={() => setIsDialogOpen(false)}
//                 className="px-6 py-3 rounded-xl font-bold text-gray-500 hover:bg-gray-200 transition-colors"
//               >
//                 {dialogMode === 'view' ? 'إغلاق' : 'إلغاء'}
//               </button>
              
//               {dialogMode !== 'view' && (
//                 <button 
//                   onClick={handleSave}
//                   className="px-8 py-3 rounded-xl font-black text-white bg-[#25527E] hover:bg-blue-800 transition-all shadow-lg shadow-blue-900/20 flex items-center gap-2"
//                 >
//                   <Save size={18} />
//                   {dialogMode === 'add' ? 'حفظ البروتوكول الجديد' : 'حفظ التعديلات'}
//                 </button>
//               )}
              
//               {dialogMode === 'view' && (
//                 <button 
//                   onClick={() => setDialogMode('edit')}
//                   className="px-8 py-3 rounded-xl font-black text-white bg-[#25527E] hover:bg-blue-800 transition-all shadow-lg flex items-center gap-2"
//                 >
//                   <Edit2 size={18} />
//                   تعديل هذا البروتوكول
//                 </button>
//               )}
//             </div>
            
//           </div>
//         </div>
//       )}

//       {/* Global CSS for Custom Scrollbar inside the modal */}
//       <style dangerouslySetInnerHTML={{__html: `
//         .custom-scrollbar::-webkit-scrollbar { width: 6px; }
//         .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
//         .custom-scrollbar::-webkit-scrollbar-thumb { background-color: #cbd5e1; border-radius: 20px; }
//       `}} />

//     </div>
//   );
// }



// import React from 'react';
// import { FileText, Loader2 } from 'lucide-react';
// import { Toaster } from 'react-hot-toast';
// import { useProtocolsController } from '../../hooks/Doctor/Protocols/useProtocolsController';

// import ProtocolsHeader from '../../components/Protocols/ProtocolsHeader';
// import ProtocolCard from '../../components/Protocols/ProtocolCard';
// import ProtocolFormModal from '../../components/Protocols/ProtocolFormModal';
// import ProtocolViewModal from '../../components/Protocols/ProtocolViewModal';
// import DrugFormModal from '../../components/Protocols/DrugFormModal';

// export function TreatmentProtocols() {
//   const { state, actions } = useProtocolsController();
//   return (
//     <div className="min-h-screen bg-[#F8FAFC] p-4 lg:p-8 font-['Cairo'] relative" dir="rtl">
//       <Toaster />
      
//       <ProtocolsHeader 
//         searchTerm={state.searchTerm} 
//         onSearchChange={actions.setSearchTerm} 
//         onOpenAdd={() => actions.openProtocolForm('add')} 
//       />

//       <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//         {state.isLoading ? (
//           <div className="col-span-full py-32 flex flex-col items-center justify-center text-[#25527E]/40">
//             <Loader2 className="animate-spin mb-4" size={48} />
//             <p className="font-bold">جاري تحميل مكتبة البروتوكولات...</p>
//           </div>
//         ) : state.filteredProtocols.map((protocol) => (
//           <ProtocolCard 
//             key={protocol.id} 
//             protocol={protocol}
//             onView={() => actions.openProtocolView(protocol)}
//             onEdit={(e) => actions.openProtocolForm('edit', protocol, e)}
//             onDelete={(e) => actions.handleDeleteProtocol(e, protocol.id)}
//           />
//         ))}
        
//         {!state.isLoading && state.filteredProtocols.length === 0 && (
//           <div className="col-span-full py-12 flex flex-col items-center justify-center text-gray-400 bg-white rounded-[2rem] border border-dashed border-gray-200">
//             <FileText size={48} className="mb-4 opacity-20" />
//             <p className="font-bold text-lg">لا توجد بروتوكولات مطابقة</p>
//             <p className="text-sm">جرب البحث بكلمات أخرى أو أضف بروتوكولاً جديداً</p>
//           </div>
//         )}
//       </div>

//       {state.isProtocolFormOpen && (
//         <ProtocolFormModal 
//           mode={state.protocolMode}
//           currentProtocol={state.currentProtocol}
//           setCurrentProtocol={actions.setCurrentProtocol}
//           onClose={actions.closeProtocolForm}
//           onSave={actions.saveProtocol}
//           actionLoading={state.isActionLoading}
//         />
//       )}

//       {state.isProtocolViewOpen && state.currentProtocol && (
//         <ProtocolViewModal 
//           protocol={state.currentProtocol}
//           onClose={actions.closeProtocolView}
//           onOpenDrugAdd={() => actions.openDrugForm('add')}
//           onOpenDrugEdit={(drug) => actions.openDrugForm('edit', drug)}
//           onDeleteDrug={actions.deleteDrug}
//         />
//       )}

//       {state.isDrugFormOpen && (
//         <DrugFormModal 
//           mode={state.drugMode}
//           currentDrug={state.currentDrug}
//           setCurrentDrug={actions.setCurrentDrug}
//           onClose={actions.closeDrugForm}
//           onSave={actions.saveDrug}
//           actionLoading={state.isActionLoading}
//         />
//       )}

//       <style dangerouslySetInnerHTML={{__html: `
//         .custom-scrollbar::-webkit-scrollbar { width: 6px; }
//         .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
//         .custom-scrollbar::-webkit-scrollbar-thumb { background-color: #cbd5e1; border-radius: 20px; }
//       `}} />
//     </div>
//   );
// }


import React from 'react';
import { FileText, Loader2 } from 'lucide-react';
import { Toaster } from 'react-hot-toast';
import { useProtocolsController } from '../../hooks/Doctor/Protocols/useProtocolsController';

import ProtocolsHeader from '../../components/Protocols/ProtocolsHeader';
import ProtocolCard from '../../components/Protocols/ProtocolCard';
import ProtocolFormModal from '../../components/Protocols/ProtocolFormModal';
import ProtocolViewModal from '../../components/Protocols/ProtocolViewModal';
import DrugFormModal from '../../components/Protocols/DrugFormModal';

export function TreatmentProtocols() {
  const { state, actions } = useProtocolsController();

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 lg:p-8 font-['Cairo'] relative" dir="rtl">
      <Toaster />
      
      <ProtocolsHeader 
        searchTerm={state.searchTerm} 
        onSearchChange={actions.setSearchTerm} 
        onOpenAdd={() => actions.openProtocolForm('add')} 
      />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {state.isLoading ? (
          <div className="col-span-full py-32 flex flex-col items-center justify-center text-[#25527E]/40">
            <Loader2 className="animate-spin mb-4" size={48} />
            <p className="font-bold">جاري تحميل مكتبة البروتوكولات...</p>
          </div>
        ) : state.filteredProtocols.map((protocol) => (
          <ProtocolCard 
            key={protocol.id} 
            protocol={protocol}
            onView={() => actions.openProtocolView(protocol)}
            onEdit={(e) => actions.openProtocolForm('edit', protocol, e)}
            onDelete={(e) => actions.requestDeleteProtocol(e, protocol)} // 👈 استخدام دالة الحذف الجديدة
          />
        ))}
        
        {!state.isLoading && state.filteredProtocols.length === 0 && (
          <div className="col-span-full py-12 flex flex-col items-center justify-center text-gray-400 bg-white rounded-[2rem] border border-dashed border-gray-200">
            <FileText size={48} className="mb-4 opacity-20" />
            <p className="font-bold text-lg">لا توجد بروتوكولات مطابقة</p>
          </div>
        )}
      </div>

      {state.isProtocolFormOpen && (
        <ProtocolFormModal 
          mode={state.protocolMode}
          currentProtocol={state.currentProtocol}
          setCurrentProtocol={actions.setCurrentProtocol}
          onClose={actions.closeProtocolForm}
          onSave={actions.saveProtocol}
          actionLoading={state.isActionLoading}
        />
      )}

      {state.isProtocolViewOpen && state.currentProtocol && (
        <ProtocolViewModal 
          protocol={state.currentProtocol}
          onClose={actions.closeProtocolView}
          onOpenDrugAdd={() => actions.openDrugForm('add')}
          onOpenDrugEdit={(drug) => actions.openDrugForm('edit', drug)}
          onDeleteDrug={actions.requestDeleteDrug} // 👈 استخدام دالة الحذف الجديدة
        />
      )}

      {state.isDrugFormOpen && (
        <DrugFormModal 
          mode={state.drugMode}
          currentDrug={state.currentDrug}
          setCurrentDrug={actions.setCurrentDrug}
          onClose={actions.closeDrugForm}
          onSave={actions.saveDrug}
          actionLoading={state.isActionLoading}
        />
      )}

      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background-color: #cbd5e1; border-radius: 20px; }
      `}} />
    </div>
  );
}