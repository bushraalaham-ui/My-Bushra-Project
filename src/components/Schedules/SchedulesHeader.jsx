import React from 'react';
import { CalendarDays, Plus } from 'lucide-react';

export default function SchedulesHeader({ viewType, onSetViewType, onOpenAdd }) {
  return (
    <div className="mb-8 bg-white p-6 lg:p-8 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
      <div className="flex items-center gap-5">
        <div className="bg-[#25527E]/10 p-4 rounded-2xl">
          <CalendarDays className="w-8 h-8 text-[#25527E]" />
        </div>
        <div>
          <h1 className="text-2xl font-black text-[#25527E] mb-2">إدارة الجدول الزمني</h1>
          <p className="text-gray-600 text-md font-semibold">تخصيص أوقات الدوام وفترات المواعيد المتاحة للحجز</p>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
        {/* Tabs */}
        <div className="flex bg-gray-50 p-1.5 rounded-2xl border border-gray-100 w-full sm:w-auto">
          {[
            { id: 'daily', label: 'يومي' },
            { id: 'weekly', label: 'أسبوعي' },
            { id: 'monthly', label: 'شهري' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => onSetViewType(tab.id)}
              className={`flex-1 sm:flex-none px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
                viewType === tab.id 
                  ? 'bg-[#25527E] text-white shadow-md' 
                  : 'text-gray-500 hover:text-gray-800 hover:bg-gray-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <button 
          onClick={onOpenAdd}
          className="w-full sm:w-auto bg-[#25527E] hover:bg-[#366A9E] text-white px-8 py-3 rounded-2xl font-black flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-900/20"
        >
          <Plus size={18} />
          إضافة دوام
        </button>
      </div>
    </div>
  );
}