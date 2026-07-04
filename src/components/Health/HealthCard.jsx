import { Stethoscope, BrainCircuit, Calendar, Edit3, Trash2, Loader2 } from 'lucide-react';

export const HealthCard = ({ item, state, actions, openDialog }) => (
  <div className="bg-white p-6 rounded-[1.8rem] border border-gray-100 flex flex-col lg:flex-row items-center gap-6 hover:shadow-md transition-shadow group">
    {/* Image */}
    <div className="w-24 h-24 bg-gray-50 rounded-2xl overflow-hidden shrink-0 border border-gray-100 flex items-center justify-center">
      {state.activeTab === 'medical' ? (
        <Stethoscope size={40} className="text-blue-300" />
      ) : (
        item.image ? (
          <img
            src={item.image.startsWith("http") ? item.image : `${import.meta.env.VITE_BASE_URL}/${item.image}`}
            alt=""
            className="w-full h-full object-cover"
          />
        ) : (
          <BrainCircuit size={40} className="text-purple-200" />
        )
      )}
    </div>

    {/* Content */}
    <div className="flex-1 space-y-2 text-center lg:text-right w-full">
      <div className="flex flex-col lg:flex-row lg:items-center gap-3">
        <h4 className="text-xl font-[900] text-[#25527E] line-clamp-1">{item.title}</h4>
        <span className={`px-4 py-1 rounded-full text-[10px] font-black w-fit mx-auto lg:mx-0 ${
          state.activeTab === 'medical' ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'
        }`}>
          {state.activeTab === 'medical' ? 'نصيحة طبية' : 'دعم نفسي'}
        </span>
      </div>

      <p className="text-gray-500 text-base font-bold line-clamp-2 leading-relaxed h-12">{item.content}</p>

      <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-start gap-y-2 gap-x-6 pt-2 text-[11px] font-black text-[#25527E]/70">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-[#25527E]" />
          <span>بواسطة:</span>
          <span className="text-[#25527E] font-black">د. {item.created_by || 'المشرف العام'}</span>
        </div>
        <span className="hidden lg:block w-1 h-1 bg-gray-200 rounded-full" />
        <div className="flex items-center gap-1.5">
          <Calendar size={14} className="text-gray-300" />
          <span>{new Date(item.created_at).toLocaleDateString('ar-EG')}</span>
        </div>
      </div>
    </div>

    {/* Actions */}
    <div className="flex flex-row lg:flex-col items-center gap-3 shrink-0 border-t lg:border-t-0 lg:border-r border-gray-50 pt-4 lg:pt-0 lg:pr-6 w-full lg:w-auto justify-center">
      <button onClick={() => actions.handleOpenEditModal(item, state.activeTab)} className="p-3 rounded-xl bg-gray-50 text-[#25527E] hover:bg-[#25527E] hover:text-white transition-all">
        <Edit3 size={18} />
      </button>
      <button 
        disabled={state.actionLoading}
        onClick={() => openDialog({
          title: "حذف العنصر",
          message: "هل أنت متأكد من حذف هذا العنصر؟",
          type: "danger",
          confirmText: state.actionLoading ? "جاري الحذف..." : "حذف",
          cancelText: "إلغاء",
          onConfirm: async () => await actions.confirmDelete(item.id, state.activeTab)
        })}
        className="p-3 rounded-xl border border-red-50 text-red-400 hover:bg-red-500 hover:text-white transition-all disabled:opacity-50"
      >
        {state.actionLoading ? <Loader2 className="animate-spin" /> : <Trash2 size={18} />}
      </button>
    </div>
  </div>
);