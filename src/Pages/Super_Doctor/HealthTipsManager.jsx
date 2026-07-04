
///////////////////////////////////////////////////////
// import { useHealthManager } from '../hooks/useHealthCenter';
// import { 
//   HeartPulse, BrainCircuit, Sparkles, Send, Trash2, Edit3, 
//   Calendar, Plus, X, Loader2, Image as ImageIcon, Stethoscope
// } from 'lucide-react';

// export function HealthTipsManager() {
//   const { state, actions } = useHealthManager();

//   return (
//     <div className="p-8 space-y-8 min-h-screen bg-[#F8FAFC] font-['Cairo'] text-right" dir="rtl">
      
//       {/* 1. الهيدر الموحد - عيادة الرواد */}
//       <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
//         <div className="flex items-center gap-5">
//           <div className="w-14 h-14 bg-[#25527E] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-[#25527E]/20">
//             <Sparkles className="w-7 h-7" />
//           </div>
//           <div>
//             <h1 className="text-2xl font-[900] text-[#25527E]">مركز إدارة المحتوى</h1>
//             <p className="text-gray-400 font-bold text-sm">بث النصائح والدعم النفسي | عيادة الرواد</p>
//           </div>
//         </div>
//           <div className="flex items-center gap-3 bg-white p-2 rounded-2xl border border-gray-100 w-fit">
//             {[
//               { id: 'medical', label: 'النصائح الطبية', icon: HeartPulse },
//               { id: 'psychological', label: 'الدعم النفسي', icon: BrainCircuit }
//             ].map((tab) => (
//               <button 
//                 key={tab.id}
//                 onClick={() => actions.setActiveTab(tab.id)}
//                 className={`flex items-center gap-3 px-6 py-3 rounded-xl font-black transition-all ${
//                   state.activeTab === tab.id 
//                   ? 'bg-[#F0F7FF] text-[#25527E]' 
//                   : 'text-gray-400 hover:bg-gray-50'
//                 }`}
//               >
//                 <tab.icon className="w-5 h-5" />
//                 {tab.label}
//               </button>
//             ))}
//           </div>

//         <button 
//           onClick={actions.handleOpenAddModal}
//           className="bg-[#25527E] text-white px-8 py-4 rounded-2xl font-black flex items-center gap-3 hover:bg-[#1a3a5a] transition-all active:scale-95 shadow-lg shadow-[#25527E]/20"
//         >
//           <Plus className="w-5 h-5" /> إضافة محتوى جديد
//         </button>
//       </div>

//       {/* 2. نظام التبويبات والفلترة */}
    
//       {/* 3. القائمة الرئيسية (List View) */}
//       <div className="space-y-4">
//         {state.loading ? (
//           <div className="flex flex-col items-center py-20 gap-4">
//             <Loader2 className="w-12 h-12 text-[#25527E] animate-spin" />
//             <p className="text-[#25527E] font-bold">جاري تحميل البيانات...</p>
//           </div>
//         ) : (
//           (state.activeTab === 'medical' ? state.advices : state.psychSupports).map((item) => (
//             <div 
//               key={item.id} 
//               className="bg-white p-6 rounded-[1.8rem] border border-gray-100 flex flex-col lg:flex-row items-center gap-6 hover:shadow-md transition-shadow group"
//             >
//               {/* القسم البصري المحدث */}
//               <div className="w-24 h-24 bg-gray-50 rounded-2xl overflow-hidden shrink-0 border border-gray-100 flex items-center justify-center">
//                 {state.activeTab === 'medical' ? (
//                   /* أيقونة طبية معبرة للنصائح */
//                   <div className="flex flex-col items-center text-blue-500/40">
//                     <Stethoscope size={40} />
//                   </div>
//                 ) : (
//                   /* عرض الصورة للدعم النفسي كما طلبت */
//                   item.image ? (
//                     <img src={item.image} alt="" className="w-full h-full object-cover" />
//                   ) : (
//                     <BrainCircuit size={40} className="text-purple-200" />
//                   )
//                 )}
//               </div>

//               {/* تفاصيل النصيحة المفلترة */}
//               <div className="flex-1 space-y-2 text-center lg:text-right w-full">
//                 <div className="flex flex-col lg:flex-row lg:items-center gap-3">
//                   <h4 className="text-xl font-[900] text-gray-800">{item.title}</h4>
//                   <span className={`px-4 py-1 rounded-full text-[10px] font-black w-fit mx-auto lg:mx-0 ${
//                     state.activeTab === 'medical' ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'
//                   }`}>
//                     {state.activeTab === 'medical' ? 'نصيحة طبية' : ' دعم نفسي'}
//                   </span>
//                 </div>
                
//                 <p className="text-gray-500 text-base font-bold line-clamp-2 leading-relaxed">
//                   {item.content}
//                 </p>

//                 <div className="flex items-center justify-center lg:justify-start gap-4 pt-1 text-[11px] font-black text-gray-300">
//                   <span className="flex items-center gap-1.5 underline decoration-blue-100 underline-offset-4">
//                     <Calendar size={14} className="text-[#25527E]" /> تاريخ النشر: {new Date().toLocaleDateString('ar-EG')}
//                   </span>
//                 </div>
//               </div>

//               {/* أزرار التحكم المختصرة */}
//               <div className="flex items-center gap-3 shrink-0 border-t lg:border-t-0 lg:border-r border-gray-50 pt-4 lg:pt-0 lg:pr-6 w-full lg:w-auto justify-center">
//                 <button 
//                   onClick={() => actions.handleOpenEditModal(item, state.activeTab)}
//                   className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gray-50 text-[#25527E] font-black text-sm hover:bg-[#25527E] hover:text-white transition-all"
//                 >
//                   <Edit3 size={16} /> تعديل المحتوى
//                 </button>
//                 <button 
//                   onClick={() => actions.confirmDelete(item.id, state.activeTab)}
//                   className="p-3 rounded-xl border border-red-50 text-red-400 hover:bg-red-500 hover:text-white transition-all"
//                   title="حذف"
//                 >
//                   <Trash2 size={20} />
//                 </button>
//               </div>
//             </div>
//           ))
//         )}
//       </div>

//       {/* 4. مودال الإدخال المحدث */}
//       {state.isModalOpen && (
//         <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 backdrop-blur-sm bg-black/20">
//           <div className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
//             <div className="p-8 bg-[#25527E] text-white flex justify-between items-center shadow-lg">
//               <h2 className="text-xl font-[900]">{state.isEditing ? 'تعديل المحتوى الحالي' : 'إنشاء محتوى جديد'}</h2>
//               <button onClick={() => actions.setIsModalOpen(false)} className="hover:rotate-90 transition-transform"><X size={24} /></button>
//             </div>

//             <div className="p-10 space-y-6">
//               {(!state.contentType && !state.isEditing) ? (
//                 <div className="grid grid-cols-2 gap-6">
//                   <button onClick={() => actions.setContentType('medical')} className="flex flex-col items-center gap-4 p-10 rounded-[2.5rem] border-2 border-dashed border-gray-100 hover:border-[#25527E] hover:bg-blue-50 transition-all">
//                     <HeartPulse size={48} className="text-blue-500" />
//                     <span className="font-black text-[#25527E]">نصيحة طبية</span>
//                   </button>
//                   <button onClick={() => actions.setContentType('psychological')} className="flex flex-col items-center gap-4 p-10 rounded-[2.5rem] border-2 border-dashed border-gray-100 hover:border-purple-500 hover:bg-purple-50 transition-all">
//                     <BrainCircuit size={48} className="text-purple-500" />
//                     <span className="font-black text-purple-900">دعم نفسي</span>
//                   </button>
//                 </div>
//               ) : (
//                 <form onSubmit={actions.handleSubmit} className="space-y-6">
//                   <div className="space-y-2">
//                     <label className="text-xs font-black text-gray-400 mr-2 uppercase tracking-widest">عنوان النصيحة</label>
//                     <input required value={state.formData.title} onChange={(e) => actions.setFormData({...state.formData, title: e.target.value})} className="w-full p-5 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-blue-100 outline-none font-bold text-[#25527E]" placeholder="مثال: أهمية شرب الماء..." />
//                   </div>

//                   <div className="space-y-2">
//                     <label className="text-xs font-black text-gray-400 mr-2 uppercase tracking-widest">المحتوى بالتفصيل</label>
//                     <textarea required value={state.formData.content} onChange={(e) => actions.setFormData({...state.formData, content: e.target.value})} className="w-full p-5 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-blue-100 outline-none font-bold text-[#25527E] h-40 resize-none leading-relaxed" placeholder="اكتب النصيحة هنا..." />
//                   </div>

//                   {/* رفع الصورة فقط للدعم النفسي */}
//                   {state.activeTab === 'psychological' && (
//                     <div className="space-y-2">
//                        <label className="text-xs font-black text-gray-400 mr-2 uppercase tracking-widest">الصورة المرفقة</label>
//                        <label className="flex items-center justify-center gap-3 w-full p-5 bg-purple-50/50 rounded-2xl border-2 border-dashed border-purple-100 cursor-pointer hover:bg-purple-50 transition-colors">
//                           <ImageIcon className="text-purple-400" />
//                           <span className="text-purple-700 font-bold text-sm">
//                             {state.selectedFile ? state.selectedFile.name : 'اختر صورة تعبيرية للدعم النفسي'}
//                           </span>
//                           <input type="file" className="hidden" onChange={(e) => actions.setSelectedFile(e.target.files[0])} />
//                        </label>
//                     </div>
//                   )}

//                   <button 
//                     disabled={state.actionLoading}
//                     type="submit" 
//                     className="w-full py-5 bg-[#25527E] text-white rounded-2xl font-black shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
//                   >
//                     {state.actionLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Send size={20} />}
//                     {state.isEditing ? 'حفظ التعديلات' : 'نشر النصيحة الآن'}
//                   </button>
//                 </form>
//               )}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

/////////////////////////////////////////////////////


// import { useHealthManager } from '../hooks/Tips and Psychological Support/useHealthManager';
// import { 
//   HeartPulse, BrainCircuit, Sparkles, Send, Trash2, Edit3, 
//   Calendar, Plus, X, Loader2, Image as ImageIcon, Stethoscope
// } from 'lucide-react';
// import { useDialog } from '../shared/DialogContext';
// export function HealthTipsManager() {
//   const { state, actions } = useHealthManager();
//   const { openDialog } = useDialog();

//    return (
//     <div className="p-8 space-y-8 min-h-screen bg-[#F8FAFC] font-['Cairo'] text-right" dir="rtl">
//       {/*Header */}
//       <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
//         <div className="flex items-center gap-5">
//           <div className="w-14 h-14 bg-[#25527E] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-[#25527E]/20">
//             <Sparkles className="w-7 h-7" />
//           </div>
//           <div>
//             <h1 className="text-2xl font-[900] text-[#25527E]">مركز إدارة المحتوى</h1>
//             <p className="text-gray-400 font-bold text-sm">بث النصائح والدعم النفسي | عيادة الرواد</p>
//           </div>
//         </div>

//         <div className="flex items-center gap-3 bg-white p-2 rounded-2xl border border-gray-100 w-fit">
//           {[
//             { id: 'medical', label: 'النصائح الطبية', icon: HeartPulse },
//             { id: 'psychological', label: 'الدعم النفسي', icon: BrainCircuit }
//           ].map((tab) => (
//             <button 
//               key={tab.id}
//               onClick={() => actions.setActiveTab(tab.id)}
//               className={`flex items-center gap-3 px-6 py-3 rounded-xl font-black transition-all ${
//                 state.activeTab === tab.id 
//                 ? 'bg-[#F0F7FF] text-[#25527E]' 
//                 : 'text-gray-400 hover:bg-gray-50'
//               }`}
//             >
//               <tab.icon className="w-5 h-5" />
//               {tab.label}
//             </button>
//           ))}
//         </div>

//         <button 
//           onClick={() => {
//             actions.setContentType(null); 
//             actions.handleOpenAddModal();
//           }}
//           className="bg-[#25527E] text-white px-8 py-4 rounded-2xl font-black flex items-center gap-3 hover:bg-[#1a3a5a] transition-all active:scale-95 shadow-lg shadow-[#25527E]/20"
//         >
//           <Plus className="w-5 h-5" /> إضافة محتوى جديد
//         </button>
//       </div>

//       {/* القائمة الرئيسية  */}
//         <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

//         {/* 🔄 Loading */}
//         {state.loading ? (
//           <div className="col-span-full">
//             <div className="w-full border border-dashed border-gray-200 rounded-[2.5rem] bg-gray-50/60 py-24 flex flex-col items-center justify-center text-center">

//               <Loader2 className="animate-spin text-[#25527E] mb-4" size={36} />

//               <p className="text-[#25527E] font-bold text-sm">
//                 جاري تحميل البيانات...
//               </p>

//             </div>
//           </div>

//         ) : (state.activeTab === 'medical' ? state.advices : state.psychSupports).length === 0 ? (
  
//           /* 🔥 EMPTY STATE */
//           <div className="col-span-full">
//             <div className="w-full border border-dashed border-gray-200 rounded-[2.5rem] bg-gray-50/60 py-24 flex flex-col items-center justify-center text-center">

//               {/* Icon */}
//               <div className="w-20 h-20 flex items-center justify-center mb-6">
//                 {state.activeTab === "medical" ? (
//                   <HeartPulse className="text-[#25527E]/30" size={36} />
//                 ) : (
//                   <BrainCircuit className="text-purple-300" size={36} />
//                 )}
//               </div>

//               {/* Title */}
//               <h3 className="text-xl font-black text-[#25527E] mb-2">
//                 لا يوجد محتوى بعد
//               </h3>

//               {/* Description */}
//               <p className="text-gray-400 text-sm max-w-md leading-relaxed">
//                 {state.activeTab === "medical"
//                   ? "لم يتم إضافة أي نصائح طبية حتى الآن، يمكنك البدء بمشاركة نصائحك مع المرضى"
//                   : "لا يوجد محتوى دعم نفسي حالياً، ابدأ بإضافة محتوى يساعد المرضى نفسياً"}
//               </p>

//             </div>
//           </div>

//         ) : (

//           /* 🔥 LIST */
//           (state.activeTab === 'medical' ? state.advices : state.psychSupports).map((item) => (
//              console.log("IMAGE:", item.image),
//             <div 
//               key={item.id} 
//               className="bg-white p-6 rounded-[1.8rem] border border-gray-100 flex flex-col lg:flex-row items-center gap-6 hover:shadow-md transition-shadow group"
//             >

//               {/* Image */}
//               <div className="w-24 h-24 bg-gray-50 rounded-2xl overflow-hidden shrink-0 border border-gray-100 flex items-center justify-center">
//                 {state.activeTab === 'medical' ? (
//                   <Stethoscope size={40} className="text-blue-300" />
//                 ) : (
//                   item.image ? (
//                       <img
//                         src={
//                           item.image
//                             ? item.image.startsWith("http")
//                               ? item.image
//                               : `${import.meta.env.VITE_BASE_URL}/${item.image}`
//                             : "/placeholder.png"
//                         }
//                         alt=""
//                         className="w-full h-full object-cover"
//                       />                  ) : (
//                     <BrainCircuit size={40} className="text-purple-200" />
//                   )
//                 )}
//               </div>

//               {/* Content */}
//               <div className="flex-1 space-y-2 text-center lg:text-right w-full">
                
//                 <div className="flex flex-col lg:flex-row lg:items-center gap-3">
//                   <h4 className="text-xl font-[900] text-[#25527E] line-clamp-1">
//                     {item.title}
//                   </h4>

//                   <span className={`px-4 py-1 rounded-full text-[10px] font-black w-fit mx-auto lg:mx-0 ${
//                     state.activeTab === 'medical'
//                       ? 'bg-blue-50 text-blue-600'
//                       : 'bg-purple-50 text-purple-600'
//                   }`}>
//                     {state.activeTab === 'medical' ? 'نصيحة طبية' : 'دعم نفسي'}
//                   </span>
//                 </div>

//                 <p className="text-gray-500 text-base font-bold line-clamp-2 leading-relaxed h-12">
//                   {item.content}
//                 </p>

//                 <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-start gap-y-2 gap-x-6 pt-2 text-[11px] font-black text-[#25527E]/70">

//                   <div className="flex items-center gap-1.5">
//                     <div className="w-2 h-2 rounded-full bg-[#25527E]" />
//                     <span>بواسطة:</span>
//                     <span className="text-[#25527E] font-black">
//                       د. {item.created_by || 'المشرف العام'}
//                     </span>
//                   </div>

//                   <span className="hidden lg:block w-1 h-1 bg-gray-200 rounded-full" />

//                   <div className="flex items-center gap-1.5">
//                     <Calendar size={14} className="text-gray-300" />
//                     <span>
//                       {new Date(item.created_at).toLocaleDateString('ar-EG')}
//                     </span>
//                   </div>

//                 </div>
//               </div>

//               {/* Actions */}
//               <div className="flex flex-row lg:flex-col items-center gap-3 shrink-0 border-t lg:border-t-0 lg:border-r border-gray-50 pt-4 lg:pt-0 lg:pr-6 w-full lg:w-auto justify-center">
                
//                 <button 
//                   onClick={() => actions.handleOpenEditModal(item, state.activeTab)}
//                   className="p-3 rounded-xl bg-gray-50 text-[#25527E] hover:bg-[#25527E] hover:text-white transition-all"
//                 >
//                   <Edit3 size={18} />
//                 </button>
//                 <button 
//                   disabled={state.actionLoading}
//                   onClick={() =>
//                     openDialog({
//                       title: "حذف العنصر",
//                       message: "هل أنت متأكد من حذف هذا العنصر؟",
//                       type: "danger",
//                       confirmText: state.actionLoading ? "جاري الحذف..." : "حذف",
//                       cancelText: "إلغاء",
//                       onConfirm: async (closeDialog) => {
//                         await actions.confirmDelete(item.id, state.activeTab);
//                         // closeDialog();
//                       }
//                     })
//                   }
//                   className="p-3 rounded-xl border border-red-50 text-red-400 hover:bg-red-500 hover:text-white transition-all disabled:opacity-50"
//                 >
//                   {state.actionLoading ? <Loader2 className="animate-spin" /> : <Trash2 size={18} />}
//                 </button>

//               </div>

//             </div>
//           ))

//         )}
//           </div>

//       {/*  المودال - (الاختيار بين النوعين) */}
//       {state.isModalOpen && (
//         <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 backdrop-blur-sm bg-black/20">
//           <div className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
//             <div className="p-8 bg-[#25527E] text-white flex justify-between items-center shadow-lg">
//               <h2 className="text-xl font-[900] text-white">{state.isEditing ? 'تعديل المحتوى الحالي' : 'إنشاء محتوى جديد'}</h2>
//               <button onClick={() => actions.setIsModalOpen(false)} className="hover:rotate-90 transition-transform"><X size={24} /></button>
//             </div>

//             <div className="p-10 space-y-6">
//               {(!state.contentType && !state.isEditing) ? (
//                 <div className="grid grid-cols-2 gap-6">
//                   <button onClick={() => actions.setContentType('medical')} className="flex flex-col items-center gap-4 p-10 rounded-[2.5rem] border-2 border-dashed border-gray-100 hover:border-[#25527E] hover:bg-blue-50 transition-all">
//                     <HeartPulse size={48} className="text-blue-500" />
//                     <span className="font-black text-[#25527E]">نصيحة طبية</span>
//                   </button>
//                   <button onClick={() => actions.setContentType('psychological')} className="flex flex-col items-center gap-4 p-10 rounded-[2.5rem] border-2 border-dashed border-gray-100 hover:border-purple-500 hover:bg-purple-50 transition-all">
//                     <BrainCircuit size={48} className="text-purple-500" />
//                     <span className="font-black text-purple-900">دعم نفسي</span>
//                   </button>
//                 </div>
//               ) : (
//                 <form onSubmit={actions.handleSubmit} className="space-y-6">
//                 <div className="space-y-2">
//                   <label className="text-xs font-black text-gray-400 mr-2 uppercase tracking-widest">
//                     {state.contentType === "medical"
//                       ? "عنوان النصيحة الطبية"
//                       : "عنوان الدعم النفسي"}
//                   </label>

//                   <input
//                     required
//                     value={state.formData.title}
//                     onChange={(e) =>
//                       actions.setFormData({
//                         ...state.formData,
//                         title: e.target.value
//                       })
//                     }
//                     className="w-full p-5 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-blue-100 outline-none font-bold text-[#25527E]"
//                     placeholder={
//                       state.contentType === "medical"
//                         ? "مثال: أهمية شرب الماء يومياً"
//                         : "مثال: كيف تتعامل مع القلق اليومي"
//                     }
//                   />
//                 </div>

//                   <div className="space-y-2">
//                     <label className="text-xs font-black text-gray-400 mr-2 uppercase tracking-widest">المحتوى بالتفصيل</label>
//                     <textarea required value={state.formData.content} onChange={(e) => actions.setFormData({...state.formData, content: e.target.value})} className="w-full p-5 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-blue-100 outline-none font-bold text-[#25527E] h-40 resize-none leading-relaxed" placeholder="اكتب النصيحة هنا..." />
//                   </div>

//                   {state.contentType === 'psychological' && (
//                     <div className="space-y-2">
//                        <label className="text-xs font-black text-gray-400 mr-2 uppercase tracking-widest">الصورة المرفقة</label>
//                        <label className="flex items-center justify-center gap-3 w-full p-5 bg-purple-50/50 rounded-2xl border-2 border-dashed border-purple-100 cursor-pointer hover:bg-purple-50 transition-colors">
//                           <ImageIcon className="text-purple-400" />
//                           <span className="text-purple-700 font-bold text-sm">
//                             {state.selectedFile ? state.selectedFile.name : 'اختر صورة تعبيرية للدعم النفسي'}
//                           </span>
//                           <input type="file" className="hidden" onChange={(e) => actions.setSelectedFile(e.target.files[0])} />
//                        </label>
//                     </div>
//                   )}

//                   <button 
//                     disabled={state.actionLoading}
//                     type="submit" 
//                     className="w-full py-5 bg-[#25527E] text-white rounded-2xl font-black shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
//                   >
//                     {state.actionLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Send size={20} />}
//                     {state.isEditing ? 'حفظ التعديلات' : 'نشر الآن'}
//                   </button>
//                 </form>
//               )}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

import { useHealthManager } from '../../hooks/SuperDoctor/useHealthManager';
import { useDialog } from '../../shared/DialogContext';
import { HealthHeader } from '../../components/Health/HealthHeader';
import { HealthList } from '../../components/Health/HealthList'; 
import { HealthModal } from '../../components/Health/HealthModal';
export function HealthTipsManager() {
const { state, actions } = useHealthManager();
const { openDialog } = useDialog();

  return (
    <div className="p-8 space-y-8 min-h-screen  font-['Cairo'] text-right" dir="rtl">
      
      <HealthHeader state={state} actions={actions} />

      <HealthList 
        state={state} 
        actions={actions} 
        openDialog={openDialog} 
      />

      {state.isModalOpen && (
        <HealthModal state={state} actions={actions} />
      )}

    </div>
  );
}