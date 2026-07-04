import React from 'react';
import { Edit2, Trash2, Pill, Calendar, Activity } from 'lucide-react';

export default function ProtocolCard({ protocol, onView, onEdit, onDelete }) {
  return (
    <div onClick={onView} className="group bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:shadow-blue-900/5 hover:border-blue-100 transition-all cursor-pointer relative overflow-hidden flex flex-col h-full">
      <div className="absolute top-0 right-0 w-full h-1.5 bg-gradient-to-r from-transparent to-[#25527E] opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <div className="flex justify-between items-start mb-5">
        <div>
          <span className="inline-block px-3 py-1 bg-blue-50 text-[#25527E] font-bold text-[10px] rounded-lg mb-2">{protocol.disease_type}</span>
          <h3 className="text-xl font-black text-gray-800 group-hover:text-[#25527E] transition-colors line-clamp-1">{protocol.name}</h3>
        </div>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
          <button onClick={onEdit} className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-colors"><Edit2 size={16} /></button>
          <button onClick={onDelete} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"><Trash2 size={16} /></button>
        </div>
      </div>
      <div className="flex-1 mb-5">
        <p className="text-xs font-bold text-gray-400 mb-3 flex items-center gap-1.5"><Pill size={14} /> تركيبة الأدوية ({protocol.drugs?.length || 0})</p>
        <div className="flex flex-wrap gap-2">
          {protocol.drugs?.map((drug, idx) => (
            <span key={idx} className="px-2.5 py-1.5 bg-gray-50 border border-gray-100 text-gray-600 text-xs font-semibold rounded-lg flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>{drug.name}
            </span>
          ))}
        </div>
      </div>
      <div className="pt-4 border-t border-gray-50 flex items-center justify-between text-xs font-bold text-gray-500">
        <div className="flex items-center gap-1.5"><Calendar size={14} className="text-[#25527E]" /> {protocol.suggested_number_of_cycles} دورات</div>
        <div className="flex items-center gap-1.5 bg-gray-50 px-3 py-1 rounded-lg"><Activity size={14} className="text-[#10B981]" /> كل {protocol.cycle_length_days} يوماً</div>
      </div>
    </div>
  );
}