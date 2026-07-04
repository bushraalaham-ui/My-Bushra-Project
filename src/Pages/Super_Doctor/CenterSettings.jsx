// import React from 'react';
// import { useCenterManager } from '../hooks/useCenter';
// import { 
//   MapPin, Clock, List, ChevronRight, ChevronLeft, 
//   Plus, Edit, Loader2, Building, Layout, CheckCircle2
// } from 'lucide-react';

// export default function CenterSettings() {
//     const { 
//         branches = [], 
//         currentBranch = null, 
//         loading = false, 
//         currentIndex = 0, 
//         setCurrentIndex, 
//         totalBranches = 0 
//     } = useCenterManager();

//     if (loading) return (
//         <div className="flex h-screen items-center justify-center bg-white">
//             <Loader2 className="w-8 h-8 animate-spin text-[#25527E]" />
//         </div>
//     );

//     return (
//         <div className="min-h-screen bg-[#F0F2F5] font-['Cairo'] text-[#1A1C1E]" dir="rtl">
            
//             {/* 1. Top Slim Navigation - بار علوي نحيف واحترافي */}
//             <nav className="w-full bg-[#25527E] text-white shadow-lg">
//                 <div className="max-w-[1440px] mx-auto px-6 py-3 flex justify-between items-center">
//                     <div className="flex items-center gap-3">
//                         <div className="bg-white/20 p-2 rounded-lg">
//                             <Layout size={20} />
//                         </div>
//                         <span className="text-lg font-bold tracking-tight">نظام إدارة الفروع والخدمات</span>
//                     </div>
//                     <div className="flex items-center gap-4">
//                         <span className="text-xs font-medium bg-green-500/20 text-green-300 px-3 py-1 rounded-full border border-green-500/30">
//                             النظام متصل
//                         </span>
//                     </div>
//                 </div>
//             </nav>

//             {/* 2. Action Bar - شريط العمليات */}
//             <div className="w-full bg-white border-b border-gray-200 shadow-sm">
//                 <div className="max-w-[1440px] mx-auto px-6 py-4 flex justify-between items-center">
//                     <div className="flex items-center gap-4">
//                         <button 
//                             onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
//                             className="p-2 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200 disabled:opacity-30"
//                             disabled={currentIndex === 0}
//                         >
//                             <ChevronRight size={22} />
//                         </button>
//                         <div className="text-center px-4 border-l border-r border-gray-100">
//                             <p className="text-[10px] font-bold text-gray-400 uppercase">عرض الفرع</p>
//                             <p className="text-sm font-black text-[#25527E]">{currentIndex + 1} / {totalBranches}</p>
//                         </div>
//                         <button 
//                             onClick={() => setCurrentIndex(Math.min(totalBranches - 1, currentIndex + 1))}
//                             className="p-2 hover:bg-gray-100 rounded-lg transition-colors border border-gray-200 disabled:opacity-30"
//                             disabled={currentIndex === totalBranches - 1}
//                         >
//                             <ChevronLeft size={22} />
//                         </button>
//                     </div>

//                     <div className="flex gap-2">
//                         <button 
//                             onClick={() => alert("تعديل الفرع")}
//                             className="flex items-center gap-2 px-5 py-2.5 border border-gray-200 text-gray-600 rounded-lg text-sm font-bold hover:bg-gray-50 transition-all"
//                         >
//                             <Edit size={16} /> تعديل البيانات
//                         </button>
//                         <button 
//                             onClick={() => alert("إضافة فرع")}
//                             className="flex items-center gap-2 px-5 py-2.5 bg-[#25527E] text-white rounded-lg text-sm font-bold hover:bg-[#1a3a5a] shadow-md shadow-blue-900/10 transition-all"
//                         >
//                             <Plus size={18} /> إضافة فرع جديد
//                         </button>
//                     </div>
//                 </div>
//             </div>

//             {/* 3. Main Dashboard Content */}
//             <main className="max-w-[1440px] mx-auto p-6 lg:p-10">
//                 <div className="grid grid-cols-12 gap-8">
                    
//                     {/* الجانب الأيمن: البطاقة التعريفية (4 أعمدة) */}
//                     <div className="col-span-12 lg:col-span-4 space-y-6">
//                         <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm relative overflow-hidden">
//                             <div className="absolute top-0 left-0 w-2 h-full bg-[#25527E]" />
//                             <Building className="text-gray-100 absolute -bottom-4 -left-4 w-32 h-32 rotate-12" />
                            
//                             <div className="relative z-10">
//                                 <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">اسم المنشأة / الفرع</h3>
//                                 <h2 className="text-3xl font-[900] text-[#25527E] mb-6 leading-tight">
//                                     {currentBranch?.location}
//                                 </h2>
                                
//                                 <div className="space-y-5">
//                                     <div className="flex gap-4">
//                                         <div className="mt-1"><MapPin size={18} className="text-red-500" /></div>
//                                         <div>
//                                             <p className="text-xs font-bold text-gray-400">العنوان الجغرافي</p>
//                                             <p className="text-sm font-bold text-gray-700 mt-0.5">{currentBranch?.address_on_map}</p>
//                                         </div>
//                                     </div>
//                                     <div className="flex gap-4">
//                                         <div className="mt-1"><Clock size={18} className="text-blue-500" /></div>
//                                         <div>
//                                             <p className="text-xs font-bold text-gray-400">ساعات العمل</p>
//                                             <p className="text-sm font-bold text-gray-700 mt-0.5">{currentBranch?.opening_hours || "غير محددة"}</p>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>

//                     {/* الجانب الأيسر: قائمة الخدمات (8 أعمدة) */}
//                     <div className="col-span-12 lg:col-span-8">
//                         <div className="bg-white rounded-2xl border border-gray-200 shadow-sm flex flex-col h-full">
//                             <div className="p-6 border-b border-gray-100 flex justify-between items-center">
//                                 <div>
//                                     <h3 className="text-lg font-black text-[#25527E]">الخدمات المعتمدة</h3>
//                                     <p className="text-xs text-gray-400 font-bold mt-0.5">قائمة بجميع الخدمات الطبية واللوجستية في هذا الموقع</p>
//                                 </div>
//                                 <div className="bg-blue-50 text-blue-700 px-4 py-1.5 rounded-lg text-xs font-black border border-blue-100">
//                                     {currentBranch?.services?.split(/[,\n]/).length || 0} خدمة
//                                 </div>
//                             </div>

//                             <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-4 overflow-y-auto max-h-[500px]">
//                                 {currentBranch?.services ? currentBranch.services.split(/[,\n]/).map((service, idx) => (
//                                     <div key={idx} className="flex items-center gap-4 p-4 bg-[#F8FAFC] rounded-xl border border-gray-100 hover:border-blue-200 transition-all group">
//                                         <div className="bg-white p-2 rounded-lg shadow-sm group-hover:bg-[#25527E] group-hover:text-white transition-colors">
//                                             <CheckCircle2 size={16} />
//                                         </div>
//                                         <span className="text-sm font-bold text-gray-700">{service.trim()}</span>
//                                     </div>
//                                 )) : (
//                                     <div className="col-span-full py-20 text-center">
//                                         <List size={48} className="mx-auto text-gray-200 mb-4" />
//                                         <p className="text-gray-400 font-bold">لا توجد خدمات مسجلة لهذا الفرع</p>
//                                     </div>
//                                 )}
//                             </div>
                            
//                             <div className="p-6 bg-gray-50 border-t border-gray-100 mt-auto rounded-b-2xl">
//                                 <button className="text-[#25527E] text-xs font-black flex items-center gap-2 hover:underline">
//                                     <Plus size={14} /> إضافة خدمة جديدة للفرع
//                                 </button>
//                             </div>
//                         </div>
//                     </div>

//                 </div>
//             </main>
//         </div>
//     );
// }


import React, { useEffect, useState } from 'react';
import {
  MapPin, Clock, Plus, Loader2, Building,
  CheckCircle2, Search, X
} from 'lucide-react';

import superDoctorApi from '../../api/superDoctorApi';

export default function CenterSettings() {

  const [branches, setBranches] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    id: null,
    location: "",
    address_on_map: "",
    opening_hours: "",
    services: ""
  });

  const [search, setSearch] = useState("");

  // ================= FETCH =================
  useEffect(() => {
    fetchBranches();
  }, []);

  async function fetchBranches() {
    setLoading(true);
    try {
      const res = await superDoctorApi.getCenterInfo();
      setBranches(res.data || []);
      setSelected(res.data?.[0] || null);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  // ================= ACTIONS =================
  function openAdd() {
    setFormData({
      id: null,
      location: "",
      address_on_map: "",
      opening_hours: "",
      services: ""
    });
    setShowModal(true);
  }

  function openEdit() {
    setFormData(selected);
    setShowModal(true);
  }

  async function handleSave() {
    try {
      if (formData.id) {
        await superDoctorApi.updateCenterInfo(formData.id, formData);
      } else {
        await superDoctorApi.storeCenterInfo(formData);
      }

      setShowModal(false);
      fetchBranches();
    } catch (err) {
      console.error(err);
    }
  }

  const filtered = branches.filter(b =>
    b.location?.toLowerCase().includes(search.toLowerCase())
  );

  // ================= UI =================

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-[#25527E]" />
      </div>
    );
  }

  return (
    <div className="h-screen flex bg-[#F8FAFC] font-['Cairo']" dir="rtl">

      {/* ================= SIDEBAR ================= */}
      <div className="w-[320px] bg-white border-l flex flex-col">

        {/* HEADER */}
        <div className="p-6 border-b flex justify-between items-center">
          <h2 className="font-black text-[#25527E]">الفروع</h2>

          <button onClick={openAdd} className="p-2 bg-[#25527E] text-white rounded-xl">
            <Plus size={16}/>
          </button>
        </div>

        {/* SEARCH */}
        <div className="p-4">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300" size={16}/>
            <input
              placeholder="بحث..."
              className="w-full pr-10 pl-3 py-2 bg-gray-50 rounded-xl text-sm"
              onChange={(e)=>setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* LIST */}
        <div className="flex-1 overflow-auto space-y-2 px-3 pb-4">

          {filtered.map(branch => (
            <div
              key={branch.id}
              onClick={() => setSelected(branch)}
              className={`p-4 rounded-xl cursor-pointer transition ${
                selected?.id === branch.id
                  ? "bg-[#25527E] text-white"
                  : "hover:bg-gray-100"
              }`}
            >
              <p className="font-bold text-sm">{branch.location}</p>
              <p className="text-xs opacity-60">{branch.address_on_map}</p>
            </div>
          ))}

        </div>

      </div>

      {/* ================= DETAILS ================= */}
      <div className="flex-1 p-10 overflow-auto">

        {!selected && (
          <div className="text-center text-gray-400 mt-20">
            اختر فرع لعرض التفاصيل
          </div>
        )}

        {selected && (
          <div className="max-w-3xl space-y-8">

            {/* HEADER */}
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-black text-[#25527E]">
                {selected.location}
              </h1>

              <button
                onClick={openEdit}
                className="px-4 py-2 bg-gray-100 rounded-xl text-sm"
              >
                تعديل
              </button>
            </div>

            {/* INFO */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border space-y-4">

              <div className="flex gap-3 text-sm text-gray-600">
                <MapPin size={16}/>
                {selected.address_on_map}
              </div>

              <div className="flex gap-3 text-sm text-gray-600">
                <Clock size={16}/>
                {selected.opening_hours || "غير محدد"}
              </div>

            </div>

            {/* SERVICES */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border">
              <h3 className="font-black mb-4 text-[#25527E]">الخدمات</h3>

              <div className="grid grid-cols-2 gap-3">
                {selected.services?.split(/[,\n]/).map((s, i) => (
                  <div key={i} className="flex gap-2 text-sm items-center">
                    <CheckCircle2 size={14}/>
                    {s.trim()}
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>

      {/* ================= MODAL ================= */}
      {showModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center">

          <div className="bg-white p-6 rounded-2xl w-full max-w-md space-y-4">

            <div className="flex justify-between">
              <h3 className="font-black">
                {formData.id ? "تعديل" : "إضافة"}
              </h3>

              <button onClick={()=>setShowModal(false)}>
                <X/>
              </button>
            </div>

            <input
              placeholder="اسم الفرع"
              value={formData.location}
              onChange={(e)=>setFormData({...formData, location:e.target.value})}
              className="w-full p-3 bg-gray-50 rounded-xl"
            />

            <input
              placeholder="العنوان"
              value={formData.address_on_map}
              onChange={(e)=>setFormData({...formData, address_on_map:e.target.value})}
              className="w-full p-3 bg-gray-50 rounded-xl"
            />

            <input
              placeholder="ساعات العمل"
              value={formData.opening_hours}
              onChange={(e)=>setFormData({...formData, opening_hours:e.target.value})}
              className="w-full p-3 bg-gray-50 rounded-xl"
            />

            <textarea
              placeholder="الخدمات"
              value={formData.services}
              onChange={(e)=>setFormData({...formData, services:e.target.value})}
              className="w-full p-3 bg-gray-50 rounded-xl"
            />

            <button
              onClick={handleSave}
              className="w-full bg-[#25527E] text-white py-3 rounded-xl font-bold"
            >
              حفظ
            </button>

          </div>

        </div>
      )}

    </div>
  );
}