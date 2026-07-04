import React from 'react';
import { X, Clock, Activity, Trash2, Users, Loader2 } from 'lucide-react';

export default function SlotsViewModal({ selectedSchedule, slots, slotsLoading, onClose, onDelete }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#25527E]/40 backdrop-blur-sm">
      <div className="bg-white rounded-[2.5rem] w-full max-w-4xl max-h-[90vh] flex flex-col md:flex-row overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        
        <div className="bg-gradient-to-b from-[#25527E] to-[#1a3a5e] p-8 md:w-1/3 flex flex-col text-white relative">
          <button onClick={onClose} className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors md:hidden">
            <X size={20} />
          </button>

          <div className="mt-8 md:mt-0 flex-1">
            <h2 className="text-3xl font-black text-white mb-6" dir="ltr">{selectedSchedule.date}</h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3 text-blue-100 font-semibold bg-white/5 p-3 rounded-xl border border-white/10">
                <Clock size={18} className="text-blue-300" />
                <span>{selectedSchedule.start_time?.substring(0, 5)} إلى {selectedSchedule.end_time?.substring(0, 5)}</span>
              </div>
              <div className="flex items-center gap-3 text-blue-100 font-semibold bg-white/5 p-3 rounded-xl border border-white/10">
                <Activity size={18} className="text-[#10B981]" />
                <span>الجلسة: {selectedSchedule.slot_duration} دقيقة</span>
              </div>
            </div>

            {!slotsLoading && (
              <div className="bg-white/10 rounded-2xl p-6 text-center border border-white/10 backdrop-blur-sm">
                <span className="block text-sm text-blue-200 font-bold mb-2">إجمالي المواعيد المتاحة</span>
                <div className="text-5xl font-black text-white flex justify-center items-baseline gap-2">
                  {slots?.length || 0}
                  <span className="text-base text-blue-200">موعد</span>
                </div>
              </div>
            )}
          </div>

          <button 
            onClick={onDelete}
            className="mt-8 w-full py-4 rounded-xl font-bold text-red-200 border border-red-400/30 hover:bg-red-500/20 hover:text-white hover:border-red-500/50 transition-all flex items-center justify-center gap-2"
          >
            <Trash2 size={18} />
            حذف هذا الدوام بالكامل
          </button>
        </div>

        <div className="bg-white p-8 md:w-2/3 flex flex-col h-[60vh] md:h-auto relative">
          <button onClick={onClose} className="absolute top-6 left-6 p-2 bg-gray-50 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all hidden md:block">
            <X size={20} />
          </button>

          <div className="mb-6">
            <h3 className="text-xl font-black text-[#25527E] flex items-center gap-2">
              <Users className="w-6 h-6 text-[#25527E]" />
              المواعيد المتاحة للحجز
            </h3>
            <p className="text-gray-500 text-sm font-semibold mt-1">اختر الموعد لإدارته أو إضافة مريض</p>
          </div>

          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
            {slotsLoading ? (
              <div className="flex flex-col items-center justify-center py-20 text-[#25527E]/40">
                <Loader2 className="animate-spin mb-4" size={32} />
                <p className="font-bold text-sm">جاري تحميل المواعيد...</p>
              </div>
            ) : slots && slots.length > 0 ? (
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {slots.map((slot, idx) => (
                  <button 
                    key={idx}
                    className="py-3 px-2 bg-gray-50 border border-gray-200 rounded-xl hover:border-[#25527E] hover:bg-blue-50 transition-all group flex flex-col items-center justify-center gap-1"
                  >
                    <span className="text-[10px] font-bold text-gray-400 group-hover:text-[#25527E]/70">توقيت</span>
                    <span className="text-sm font-black text-[#25527E] group-hover:text-[#25527E]" dir="ltr">
                      {slot.start_time?.substring(0, 5)}
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-center py-20 text-gray-400 font-bold">
                <p>لا يوجد مواعيد متاحة في هذه الفترة.</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}