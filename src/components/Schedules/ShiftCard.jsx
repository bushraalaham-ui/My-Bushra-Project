import React from 'react';
import { Calendar as CalendarIcon, Edit2, Trash2, Clock, ChevronLeft } from 'lucide-react';

export default function ShiftCard({ shift, onEdit, onDelete, onView }) {
  return (
    <div 
      onClick={onView}
      className="group bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:shadow-[#25527E]/5 hover:border-[#25527E]/30 transition-all cursor-pointer relative overflow-hidden flex flex-col h-full"
    >
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-3">
          <div className="bg-blue-50 text-blue-600 p-3 rounded-xl">
            <CalendarIcon size={20} />
          </div>
          <div>
            <span className="block text-xs font-bold text-gray-400 mb-1">تاريخ الدوام</span>
            <h3 className="text-lg font-black text-[#25527E]">{shift.date}</h3>
          </div>
        </div>
        
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
          <button onClick={onEdit} className="p-2 text-gray-400 hover:text-[#25527E] hover:bg-blue-50 rounded-xl transition-colors" title="تعديل">
            <Edit2 size={16} />
          </button>
          <button onClick={onDelete} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors" title="حذف">
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="flex-1 bg-gray-50 rounded-2xl p-4 mb-4 border border-gray-100">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 text-gray-600 font-bold text-sm">
            <Clock size={16} className="text-[#25527E]" />
            من: {shift.start_time?.substring(0, 5)}
          </div>
          <div className="flex items-center gap-2 text-gray-600 font-bold text-sm">
            <Clock size={16} className="text-gray-400" />
            إلى: {shift.end_time?.substring(0, 5)}
          </div>
        </div>
        <div className="w-full h-px bg-gray-200/60 my-2"></div>
        <div className="flex justify-center items-center pt-1 text-xs font-bold text-gray-500">
          مدة الجلسة: <span className="text-[#10B981] ml-1 mr-1">{shift.slot_duration}</span> دقيقة
        </div>
      </div>

      <div className="text-center">
        <span className="text-xs font-bold text-[#25527E] group-hover:text-[#366A9E] transition-colors flex items-center justify-center gap-1">
          انقر لعرض المواعيد <ChevronLeft size={14} />
        </span>
      </div>
    </div>
  );
}