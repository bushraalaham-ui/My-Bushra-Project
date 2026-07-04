
// import { useState } from 'react';
// import { 
//   Plus, X, Loader2, Trash2, Pencil, Clock, 
//   ChevronLeft, LayoutGrid, Info, CheckCircle2, CalendarDays,
//   CalendarRange
// } from 'lucide-react';
// import toast, { Toaster } from 'react-hot-toast';
// import { useDialog } from '../../shared/DialogContext';
// import { useSchedulesManager } from '../../hooks/Doctor/useSchedulesManager';

// export function SchedulesManagement() {
//   const { openDialog } = useDialog();
//   const { state, actions } = useSchedulesManager();
//   const { 
//     schedules, 
//     loading, 
//     viewType, 
//     selectedSchedule, 
//     slots, 
//     slotsLoading, 
//     actionLoading 
//   } = state;

//   const [showSlotsModal, setShowSlotsModal] = useState(false);
//   const [showActionModal, setShowActionModal] = useState(false);
//   const [mode, setMode] = useState("add"); 
//   const [shiftData, setShiftData] = useState({
//     id: null, date: "", start_time: "", end_time: "", slot_duration: 15
//   });

//   const openSlotsDetails = (schedule) => {
//     actions.openSlots(schedule);
//     setShowSlotsModal(true);
//   };

//   const handleSave = async () => {
//     if (!shiftData.date || !shiftData.start_time) return toast.error("أكمل البيانات");
    
//     actions.saveSchedule(mode, shiftData);
//     // نغلق المودال فقط إذا لم يكن هناك خطأ (React Query سيتكفل بالباقي)
//     setShowActionModal(false);
//   };

//   const handleDeleteSchedule = (scheduleId) => {
//     openDialog({
//       title: "حذف الدوام",
//       message: "هل أنت متأكد من حذف هذا الدوام؟ لا يمكن التراجع عن هذا الإجراء.",
//       type: "danger",
//       confirmText: "حذف",
//       cancelText: "إلغاء",
//       onConfirm: () => {
//         actions.deleteSchedule(scheduleId);
//         setShowSlotsModal(false);
//       }
//     });
//   };

//   return (
//     <div className="w-full min-h-screen p-4 md:p-8 rtl" dir="rtl">
//       <Toaster />

//       {/* 1. Header Section */}
//       <div className="max-w-7xl mx-auto mb-10">
//         <div className="flex flex-col lg:flex-row justify-between items-center gap-8 bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
//           <div className="flex items-center gap-5">
//             <div className="w-16 h-16 bg-[#25527E] rounded-3xl flex items-center justify-center text-white shadow-xl shadow-[#25527E]/20">
//               <CalendarRange size={32} />
//             </div>
//             <div>
//               <h1 className="text-3xl font-black text-gray-900 tracking-tighter">إدارة الجدول الزمني</h1>
//             </div>
//           </div>

//           <div className="flex items-center gap-2 bg-gray-100 p-1.5 rounded-[1.5rem]">
//             {[
//               { id: 'daily', label: 'يومي' },
//               { id: 'weekly', label: 'أسبوعي' },
//               { id: 'monthly', label: 'شهري' }
//             ].map((item) => (
//               <button
//                 key={item.id}
//                 onClick={() => actions.setViewType(item.id)}
//                 className={`px-8 py-2.5 rounded-2xl text-sm font-black transition-all ${
//                   viewType === item.id 
//                   ? 'bg-[#25527E] text-white shadow-lg' 
//                   : 'text-gray-400 hover:text-gray-600'
//                 }`}
//               >
//                 {item.label}
//               </button>
//             ))}
//           </div>

//           <button 
//             onClick={() => { 
//               setMode("add"); 
//               setShiftData({id:null, date:"", start_time:"", end_time:"", slot_duration:15}); 
//               setShowActionModal(true); 
//             }}
//             className="bg-[#25527E] text-white px-10 py-4 rounded-2xl font-black text-lg shadow-2xl shadow-[#25527E]/30 hover:scale-105 transition-all flex items-center gap-2"
//           >
//             <Plus size={24} strokeWidth={3} /> إضافة دوام
//           </button>
//         </div>
//       </div>

//       {/* 2. الجدول الزمني */}
//       <div className="max-w-7xl mx-auto">
//         {loading ? (
//           <div className="flex justify-center py-40"><Loader2 className="animate-spin text-[#25527E]" size={40} /></div>
//         ) : (
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//               {schedules.map((s) => (
//                 <div 
//                   key={s.id}
//                   onClick={() => openSlotsDetails(s)}
//                   className="group relative bg-white border border-gray-100 p-6 rounded-[2.5rem] cursor-pointer hover:border-[#25527E] hover:shadow-2xl transition-all duration-500 overflow-hidden"
//                 >
//                   <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#25527E]/5 rounded-full group-hover:scale-[3] transition-transform duration-700" />
                  
//                   <div className="relative z-10">
//                     <div className="flex justify-between items-start mb-6">
//                       <div className="p-2 bg-[#25527E]/5 rounded-xl">
//                         <CalendarDays size={18} className="text-[#25527E]/40" />
//                       </div>

//                       <div className="flex gap-2 relative z-20">
//                         <button 
//                           onClick={(e) => { e.stopPropagation(); handleDeleteSchedule(s.id); }} 
//                           className="p-2.5 bg-red-50 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all duration-300 shadow-sm border border-red-100/50"
//                           title="حذف"
//                         >
//                           <Trash2 size={16} />
//                         </button>
                        
//                         <button 
//                           onClick={(e) => { 
//                             e.stopPropagation(); 
//                             setShiftData(s); 
//                             setMode("edit"); 
//                             setShowActionModal(true); 
//                           }} 
//                           className="p-2.5 bg-gray-50 text-blue-600 rounded-2xl hover:bg-[#25527E] hover:text-white transition-all duration-300 shadow-sm border border-gray-100"
//                           title="تعديل"
//                         >
//                           <Pencil size={16} />
//                         </button>
//                       </div>
//                     </div>
                      
//                     <h3 className="text-3xl font-black text-gray-800 mb-2">{s.date}</h3>
//                     <div className="flex items-center gap-2 text-gray-400 font-bold">
//                       <Clock size={16} className="text-[#25527E]" />
//                       <span>{s.start_time.substring(0, 5)} - {s.end_time.substring(0, 5)}</span>
//                     </div>
//                   </div>

//                   <div className="mt-8 pt-6 border-t border-gray-50 flex justify-between items-center relative z-10">
//                     <span className="text-[10px] font-black text-gray-300 uppercase">انقر لعرض المواعيد</span>
//                     <ChevronLeft size={18} className="text-[#25527E] transform group-hover:-translate-x-2 transition-transform" />
//                   </div>
//                 </div>
//               ))}
//           </div>
//         )}
//       </div>

//       {/* 3. مودال المواعيد المتاحة */}
//       {showSlotsModal && selectedSchedule && (
//         <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
//           <div className="absolute inset-0 bg-gray-900/60 backdrop-blur-md animate-in fade-in" onClick={() => setShowSlotsModal(false)} />
//           <div className="relative bg-white w-full max-w-4xl rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
//             <div className="flex flex-col md:flex-row h-full">
//               <div className="md:w-1/3 bg-[#25527E] p-10 text-white flex flex-col justify-between">
//                 <div>
//                   <h2 className="text-4xl font-black tracking-tighter mb-4">{selectedSchedule.date}</h2>
//                   <div className="space-y-4 opacity-80">
//                     <div className="flex items-center gap-3">
//                       <Clock size={20} />
//                       <span className="font-bold">{selectedSchedule.start_time.substring(0, 5)} إلى {selectedSchedule.end_time.substring(0, 5)}</span>
//                     </div>
//                     <div className="flex items-center gap-3">
//                       <Info size={20} />
//                       <span className="font-bold">الجلسة: {selectedSchedule.slot_duration} دقيقة</span>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="mt-10">
//                   <p className="text-xs font-black uppercase tracking-widest text-white/50 mb-2">إحصائية سريعة</p>
//                   <p className="text-5xl font-black">{slots.length} <span className="text-sm">موعد</span></p>
//                 </div>

//                 <button 
//                   onClick={() => handleDeleteSchedule(selectedSchedule.id)}
//                   className="mt-10 flex items-center justify-center gap-2 text-red-300 hover:text-red-100 font-bold text-sm transition-colors border border-red-300/20 py-3 rounded-2xl"
//                 >
//                   <Trash2 size={16} /> حذف هذا الدوام بالكامل
//                 </button>
//               </div>

//               <div className="md:w-2/3 p-10 max-h-[80vh] overflow-y-auto custom-scroll">
//                 <div className="flex justify-between items-center mb-8">
//                   <h3 className="text-xl font-black text-gray-800">المواعيد المتاحة للحجز</h3>
//                   <button onClick={() => setShowSlotsModal(false)} className="p-2 hover:bg-gray-100 rounded-full transition-all"><X /></button>
//                 </div>

//                 {slotsLoading ? (
//                   <div className="flex flex-col items-center justify-center py-20 text-gray-300">
//                     <Loader2 className="animate-spin mb-4" />
//                     <p className="font-bold uppercase tracking-widest text-xs">جاري تحميل المواعيد..</p>
//                   </div>
//                 ) : (
//                   <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
//                     {slots.map((slot, i) => (
//                       <div key={i} className="bg-gray-50 border border-gray-100 p-4 rounded-2xl text-center font-black text-gray-700 hover:bg-[#25527E] hover:text-white transition-all cursor-default group">
//                         <span className="block text-[10px] opacity-40 group-hover:opacity-100 mb-1">توقيت</span>
//                         {slot.start_time.substring(0, 5)}
//                       </div>
//                     ))}
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* 4. مودال الإضافة والتعديل */}
//       {showActionModal && (
//         <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
//           <div className="absolute inset-0 bg-[#25527E]/20 backdrop-blur-xl animate-in fade-in" onClick={() => setShowActionModal(false)} />
//           <div className="relative bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl p-10 animate-in slide-in-from-bottom-10 duration-500">
//             <div className="flex justify-between items-center mb-10">
//               <h2 className="text-2xl font-black text-[#25527E]">{mode === "add" ? "إضافة فترة" : "تعديل الفترة"}</h2>
//               <button onClick={() => setShowActionModal(false)} className="p-2 hover:bg-gray-100 rounded-full"><X /></button>
//             </div>

//             <div className="space-y-8">
//               <div className="space-y-2">
//                 <label className="text-xs font-black text-gray-400 uppercase tracking-widest mr-2">التاريخ</label>
//                 <input type="date" value={shiftData.date} onChange={(e) => setShiftData({...shiftData, date: e.target.value})}
//                   className="w-full text-2xl font-black border-b-2 border-gray-100 focus:border-[#25527E] outline-none py-2 transition-all bg-transparent" />
//               </div>

//               <div className="grid grid-cols-2 gap-8">
//                 <div className="space-y-2">
//                   <label className="text-xs font-black text-gray-400 uppercase tracking-widest mr-2">من</label>
//                   <input type="time" value={shiftData.start_time} onChange={(e) => setShiftData({...shiftData, start_time: e.target.value})}
//                     className="w-full text-2xl font-black border-b-2 border-gray-100 focus:border-[#25527E] outline-none py-2 transition-all bg-transparent" />
//                 </div>
//                 <div className="space-y-2">
//                   <label className="text-xs font-black text-gray-400 uppercase tracking-widest mr-2">إلى</label>
//                   <input type="time" value={shiftData.end_time} onChange={(e) => setShiftData({...shiftData, end_time: e.target.value})}
//                     className="w-full text-2xl font-black border-b-2 border-gray-100 focus:border-[#25527E] outline-none py-2 transition-all bg-transparent" />
//                 </div>
//               </div>

//               <div className="space-y-2 pb-10">
//                 <label className="text-xs font-black text-gray-400 uppercase tracking-widest mr-2">مدة الجلسة (دقيقة)</label>
//                 <input type="number" value={shiftData.slot_duration} onChange={(e) => setShiftData({...shiftData, slot_duration: e.target.value})}
//                   className="w-full text-2xl font-black border-b-2 border-gray-100 focus:border-[#25527E] outline-none py-2 transition-all bg-transparent" />
//               </div>

//               <button 
//                 onClick={handleSave}
//                 disabled={actionLoading}
//                 className="w-full bg-[#25527E] text-white py-5 rounded-3xl font-black text-lg shadow-xl shadow-[#25527E]/20 hover:bg-[#1a3a5a] transition-all flex justify-center items-center gap-2"
//               >
//                 {actionLoading ? <Loader2 className="animate-spin" /> : <><CheckCircle2 /> حفظ البيانات</>}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       <style>{`
//         .custom-scroll::-webkit-scrollbar { width: 4px; }
//         .custom-scroll::-webkit-scrollbar-thumb { background: #E2E8F0; border-radius: 10px; }
//       `}</style>
//     </div>
//   );
// }


import React from 'react';
import { CalendarDays, Loader2 } from 'lucide-react';
import { Toaster } from 'react-hot-toast';
import { useSchedulesController } from '../../hooks/Doctor/Schedules/useSchedulesController';
import SchedulesHeader from '../../components/Schedules/SchedulesHeader';
import ShiftCard from '../../components/Schedules/ShiftCard';
import ShiftFormModal from '../../components/Schedules/ShiftFormModal';
import SlotsViewModal from '../../components/Schedules/SlotsViewModal';

export function SchedulesManagement() {
  const { state, actions } = useSchedulesController();

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 lg:p-8 font-['Cairo'] relative" dir="rtl">
      <Toaster />
      
      {/* 1. الهيدر */}
      <SchedulesHeader 
        viewType={state.viewType} 
        onSetViewType={actions.setViewType} 
        onOpenAdd={() => actions.openFormModal('add')} 
      />

      {/* 2. شبكة الدوامات */}
      <div className="max-w-full mx-auto mt-8">
        {state.loading ? (
          <div className="flex flex-col items-center justify-center py-32 text-[#25527E]/40">
            <Loader2 className="animate-spin mb-4" size={48} />
            <p className="font-bold">جاري تحميل الفترات الزمنية...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {state.schedules?.map((shift) => (
              <ShiftCard 
                key={shift.id} 
                shift={shift} 
                onEdit={(e) => actions.openFormModal('edit', shift, e)} 
                onDelete={(e) => actions.handleDeleteShift(e, shift.id)} 
                onView={() => actions.openSlotsModal(shift)} 
              />
            ))}

            {(!state.schedules || state.schedules.length === 0) && !state.loading && (
              <div className="col-span-full py-20 flex flex-col items-center justify-center text-gray-400 bg-white rounded-[2.5rem] border border-dashed border-gray-200">
                <CalendarDays size={48} className="mb-4 opacity-20" />
                <p className="font-bold text-lg text-gray-600">لا يوجد فترات دوام مضافة في هذا العرض</p>
                <p className="text-sm mt-1">قم بإضافة دوام جديد للبدء في استقبال الحجوزات</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 3. النوافذ المنبثقة (Modals) */}
      {state.isFormModalOpen && (
        <ShiftFormModal 
          modalMode={state.modalMode} 
          currentShift={state.currentShift}
          setCurrentShift={actions.setCurrentShift} 
          onClose={actions.closeFormModal} 
          onSave={actions.handleSaveShift} 
          actionLoading={state.actionLoading} 
        />
      )}

      {state.isSlotsModalOpen && state.selectedSchedule && (
        <SlotsViewModal 
          selectedSchedule={state.selectedSchedule} 
          slots={state.slots} 
          slotsLoading={state.slotsLoading} 
          onClose={actions.closeSlotsModal} 
          onDelete={(e) => actions.handleDeleteShift(e, state.selectedSchedule.id)} 
        />
      )}
    </div>
  );
}