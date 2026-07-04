import { X, HeartPulse, BrainCircuit, ImageIcon, Send, Loader2 } from 'lucide-react';

export const HealthModal = ({ state, actions }) => (
  <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 backdrop-blur-sm bg-black/20">
    <div className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
      <div className="p-8 bg-[#25527E] text-white flex justify-between items-center shadow-lg">
        <h2 className="text-xl font-[900] text-white">{state.isEditing ? 'تعديل المحتوى الحالي' : 'إنشاء محتوى جديد'}</h2>
        <button onClick={() => actions.setIsModalOpen(false)} className="hover:rotate-90 transition-transform"><X size={24} /></button>
      </div>

      <div className="p-10 space-y-6">
        {(!state.contentType && !state.isEditing) ? (
          <div className="grid grid-cols-2 gap-6">
            <button onClick={() => actions.setContentType('medical')} className="flex flex-col items-center gap-4 p-10 rounded-[2.5rem] border-2 border-dashed border-gray-100 hover:border-[#25527E] hover:bg-blue-50 transition-all">
              <HeartPulse size={48} className="text-blue-500" />
              <span className="font-black text-[#25527E]">نصيحة طبية</span>
            </button>
            <button onClick={() => actions.setContentType('psychological')} className="flex flex-col items-center gap-4 p-10 rounded-[2.5rem] border-2 border-dashed border-gray-100 hover:border-purple-500 hover:bg-purple-50 transition-all">
              <BrainCircuit size={48} className="text-purple-500" />
              <span className="font-black text-purple-900">دعم نفسي</span>
            </button>
          </div>
        ) : (
          <form onSubmit={actions.handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black text-gray-400 mr-2 uppercase tracking-widest">
                {state.contentType === "medical" ? "عنوان النصيحة الطبية" : "عنوان الدعم النفسي"}
              </label>
              <input
                required
                value={state.formData.title}
                onChange={(e) => actions.setFormData({...state.formData, title: e.target.value})}
                className="w-full p-5 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-blue-100 outline-none font-bold text-[#25527E]"
                placeholder={state.contentType === "medical" ? "مثال: أهمية شرب الماء يومياً" : "مثال: كيف تتعامل مع القلق اليومي"}
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-gray-400 mr-2 uppercase tracking-widest">المحتوى بالتفصيل</label>
              <textarea required value={state.formData.content} onChange={(e) => actions.setFormData({...state.formData, content: e.target.value})} className="w-full p-5 bg-gray-50 rounded-2xl border-2 border-transparent focus:border-blue-100 outline-none font-bold text-[#25527E] h-40 resize-none leading-relaxed" placeholder="اكتب النصيحة هنا..." />
            </div>

            {state.contentType === 'psychological' && (
              <div className="space-y-2">
                <label className="text-xs font-black text-gray-400 mr-2 uppercase tracking-widest">الصورة المرفقة</label>
                <label className="flex items-center justify-center gap-3 w-full p-5 bg-purple-50/50 rounded-2xl border-2 border-dashed border-purple-100 cursor-pointer hover:bg-purple-50 transition-colors">
                  <ImageIcon className="text-purple-400" />
                  <span className="text-purple-700 font-bold text-sm">
                    {state.selectedFile ? state.selectedFile.name : 'اختر صورة تعبيرية للدعم النفسي'}
                  </span>
                  <input type="file" className="hidden" onChange={(e) => actions.setSelectedFile(e.target.files[0])} />
                </label>
              </div>
            )}

            <button 
              disabled={state.actionLoading}
              type="submit" 
              className="w-full py-5 bg-[#25527E] text-white rounded-2xl font-black shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
            >
              {state.actionLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Send size={20} />}
              {state.isEditing ? 'حفظ التعديلات' : 'نشر الآن'}
            </button>
          </form>
        )}
      </div>
    </div>
  </div>
);