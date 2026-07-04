// import React, { useState } from 'react';
// import { 
//   UserCheck, UserX, ShieldCheck, Mail, Search, 
//   Filter, CheckCircle2, XCircle, Clock, MoreVertical,
//   ShieldAlert, UserPlus, Users, BadgeCheck
// } from 'lucide-react';
// import { users } from '../data/medicalCenterData';

// export function AccountManagement() {
//   // تحويل useState لحذف تعريفات الأنواع (TypeScript types)
//   const [activeTab, setActiveTab] = useState('all');
//   const [searchTerm, setSearchTerm] = useState('');

//   const filteredUsers = users.filter(user => {
//     const matchesTab = 
//       activeTab === 'all' ? true : 
//       activeTab === 'pending' ? user.status === 'pending' : 
//       user.status === 'active';
    
//     const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
//                           user.role.toLowerCase().includes(searchTerm.toLowerCase());
    
//     return user.role !== 'super-doctor' && matchesTab && matchesSearch;
//   });

//   return (
//     <div className="p-8 space-y-10 min-h-screen bg-white font-['Cairo'] text-right" dir="rtl">
      
//       {/* 1. Header المضيء */}
//       <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 bg-gradient-to-l from-[#F0F7FF] to-[#E0E7FF] p-10 rounded-[3.5rem] shadow-sm border border-blue-50 relative overflow-hidden">
//         <div className="relative z-10 flex items-center gap-6">
//           <div className="w-16 h-16 bg-white rounded-[1.8rem] shadow-sm flex items-center justify-center text-[#25527E] border border-blue-100">
//             <Users className="w-8 h-8" />
//           </div>
//           <div>
//             <h1 className="text-2xl font-[900] text-[#25527E] tracking-tight">إدارة الكادر الطبي</h1>
//             <p className="text-[#4A7299] text-sm font-bold mt-1 tracking-wide">التحكم في طلبات الانضمام وصلاحيات موظفي الرواد</p>
//           </div>
//         </div>

//         <div className="relative z-10 flex flex-col md:flex-row items-center gap-4">
//           <div className="relative group">
//             <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-[#4A7299] w-5 h-5 transition-colors group-focus-within:text-[#25527E]" />
//             <input 
//               type="text" 
//               placeholder="ابحث بالاسم أو المسمى..." 
//               className="pr-12 pl-4 py-3.5 rounded-2xl border-none bg-white/80 backdrop-blur-md shadow-sm focus:ring-2 focus:ring-[#25527E]/20 outline-none w-72 transition-all font-bold text-sm text-[#25527E]"
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
//           <button className="flex items-center gap-2 px-6 py-3.5 bg-[#25527E] text-white rounded-2xl font-black text-xs hover:bg-[#1a3a5a] transition-all shadow-lg shadow-blue-900/10 active:scale-95">
//             <UserPlus className="w-4 h-4" /> إضافة موظف
//           </button>
//         </div>
//       </div>

//       {/* 2. نظام التبويبات (Tabs) */}
//       <div className="flex gap-2 p-1.5 bg-gray-50 rounded-3xl w-fit border border-gray-100 shadow-sm">
//         {[
//           { id: 'all', label: 'كافة الموظفين', icon: Filter },
//           { id: 'pending', label: 'طلبات معلقة', icon: Clock },
//           { id: 'active', label: 'الحسابات النشطة', icon: BadgeCheck },
//         ].map((tab) => (
//           <button
//             key={tab.id}
//             onClick={() => setActiveTab(tab.id)} // حذف (tab.id as any)
//             className={`flex items-center gap-2 px-8 py-3 rounded-[1.4rem] font-black text-xs transition-all duration-300 ${
//               activeTab === tab.id 
//               ? 'bg-white text-[#25527E] shadow-sm border border-gray-100' 
//               : 'text-gray-400 hover:text-[#25527E]'
//             }`}
//           >
//             <tab.icon className="w-4 h-4" />
//             {tab.label}
//           </button>
//         ))}
//       </div>

//       {/* 3. شبكة الموظفين (Users Grid) */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//         {filteredUsers.length > 0 ? (
//           filteredUsers.map((user) => (
//             <div key={user.id} className="group bg-white rounded-[2.8rem] p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-blue-900/[0.03] transition-all duration-500 relative flex flex-col h-full">
              
//               <div className="flex items-start justify-between mb-6">
//                 <div className="flex items-center gap-4">
//                   <div className="w-16 h-16 rounded-2xl bg-[#F8FAFF] flex items-center justify-center text-[#25527E] border border-blue-50 group-hover:scale-110 transition-transform">
//                     <span className="text-xl font-black">{user.name[0]}</span>
//                   </div>
//                   <div>
//                     <h3 className="font-[900] text-[#25527E] text-lg leading-tight mb-1.5">{user.name}</h3>
//                     <span className="text-[10px] font-black uppercase tracking-widest text-[#4A7299] bg-blue-50/50 px-3 py-1 rounded-lg border border-blue-100/50">
//                       {user.role === 'doctor' ? 'طبيب متخصص' : user.role === 'secretary' ? 'إداري' : user.role}
//                     </span>
//                   </div>
//                 </div>
//                 <button className="text-gray-300 hover:text-[#25527E] p-2 hover:bg-gray-50 rounded-xl transition-all">
//                   <MoreVertical className="w-5 h-5" />
//                 </button>
//               </div>

//               <div className="space-y-4 mb-8 flex-grow">
//                 <div className="flex items-center gap-3 text-xs font-[800] text-gray-500 bg-gray-50/50 p-3.5 rounded-2xl border border-gray-50/50">
//                   <Mail className="w-4 h-4 text-[#4A7299]" />
//                   <span className="truncate">{user.email}</span>
//                 </div>
                
//                 <div className="flex items-center justify-between px-1">
//                   <span className="text-[11px] font-black text-gray-400">حالة الحساب</span>
//                   <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black ${
//                     user.status === 'active' 
//                     ? 'bg-green-50 text-green-600' 
//                     : 'bg-amber-50 text-amber-600'
//                   }`}>
//                     <span className={`w-1.5 h-1.5 rounded-full ${user.status === 'active' ? 'bg-green-500 animate-pulse' : 'bg-amber-500'}`} />
//                     {user.status === 'active' ? 'نشط ومفعل' : 'قيد المراجعة'}
//                   </span>
//                 </div>
//               </div>

//               <div className="flex gap-3 mt-auto">
//                 {user.status === 'pending' ? (
//                   <>
//                     <button className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-[#059669] text-white rounded-2xl font-black text-[11px] hover:bg-[#047857] shadow-md shadow-green-100 transition-all">
//                       <CheckCircle2 className="w-4 h-4" /> قبول الطلب
//                     </button>
//                     <button className="px-4 flex items-center justify-center bg-red-50 text-red-500 rounded-2xl font-black text-[11px] hover:bg-red-100 transition-all">
//                       <XCircle className="w-4 h-4" />
//                     </button>
//                   </>
//                 ) : (
//                   <button className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl font-black text-[11px] transition-all border ${
//                     user.status === 'active' 
//                     ? 'bg-white text-red-500 border-red-100 hover:bg-red-50 shadow-sm' 
//                     : 'bg-[#25527E] text-white border-transparent hover:bg-[#1a3a5a]'
//                   }`}>
//                     {user.status === 'active' ? <UserX className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
//                     {user.status === 'active' ? 'إيقاف الصلاحيات' : 'تفعيل الحساب'}
//                   </button>
//                 )}
//               </div>
//             </div>
//           ))
//         ) : (
//           <div className="col-span-full py-24 text-center bg-[#F8FAFF] rounded-[3.5rem] border border-dashed border-blue-100">
//             <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mx-auto mb-6 text-blue-100 shadow-sm">
//                 <Search className="w-10 h-10" />
//             </div>
//             <h3 className="text-xl font-black text-[#25527E] mb-2">لا يوجد موظفين بهذا الاسم</h3>
//             <p className="text-[#4A7299] font-bold max-w-xs mx-auto text-sm">تأكد من كتابة الاسم بشكل صحيح أو تغيير فلتر البحث.</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
///////////////
// import React, { useState, useEffect } from 'react';
// import {
//   Mail, Search,
//   CheckCircle2, XCircle, Clock,
//   Users, ShieldCheck, BadgeCheck, Crown,UserPlus
// } from 'lucide-react';

// import superDoctorApi from '../../api/superDoctorApi';

// export function AccountManagement() {

//   const [activeTab, setActiveTab] = useState('pending');
//   const [searchTerm, setSearchTerm] = useState('');
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [actionLoading, setActionLoading] = useState(null);

//   // ================= FETCH =================
//   useEffect(() => {
//     fetchUsers();
//   }, [activeTab]);

//   async function fetchUsers() {
//     setLoading(true);

//     try {
//       let res;

//       switch (activeTab) {
//         case "pending":
//           res = await superDoctorApi.getPendingUsers();
//           break;
//         case "accepted":
//           res = await superDoctorApi.getapproved_users();
//           break;
//         case "rejected":
//           res = await superDoctorApi.getrejected_users();
//           break;
//         case "super":
//           res = await superDoctorApi.getsuper_doctors();
//           break;
//       }

//       setUsers(res.data || []);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setTimeout(() => setLoading(false), 300);
//     }
//   }

//   // ================= ACTIONS =================
//   async function handleAccept(id) {
//     setActionLoading(id);
//     await superDoctorApi.acceptUser(id);
//     fetchUsers();
//     setActionLoading(null);
//   }

//   async function handleReject(id) {
//     setActionLoading(id);
//     await superDoctorApi.rejectUser(id);
//     fetchUsers();
//     setActionLoading(null);
//   }

//   async function handlePromote(id) {
//     setActionLoading(id);
//     await superDoctorApi.toggleDoctorRole(id);
//     fetchUsers();
//     setActionLoading(null);
//   }

//   // ================= HELPERS =================

//   function getRoleLabel(role) {
//     return role === "doctor" ? "طبيب متخصص" : "إداري";
//   }

//   function getRoleStyle(role) {
//     return role === "doctor"
//       ? "bg-blue-50 text-[#25527E]"
//       : "bg-purple-50 text-purple-600";
//   }

//   function getStatusStyle() {
//     switch (activeTab) {
//       case "pending": return "bg-amber-50 text-amber-600";
//       case "accepted": return "bg-green-50 text-green-600";
//       case "rejected": return "bg-red-50 text-red-600";
//       case "super": return "bg-indigo-50 text-indigo-600";
//     }
//   }

//   function getStatusLabel() {
//     switch (activeTab) {
//       case "pending": return "قيد المراجعة";
//       case "accepted": return "نشط ومفعل";
//       case "rejected": return "مرفوض";
//       case "super": return "سوبر دكتور";
//     }
//   }

//   const filteredUsers = users.filter(user =>
//     user.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//           <div className="p-8 space-y-10 min-h-screen bg-white font-['Cairo'] text-right" dir="rtl">

//             {/* 🔥 HEADER الاحترافي */}
//             <div className="flex flex-col lg:flex-row justify-between items-center gap-6 bg-gradient-to-l from-[#F0F7FF] to-[#E0E7FF] p-10 rounded-[3rem] border border-blue-50">

//               <div className="flex items-center gap-5">
//                 <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-[#25527E] shadow-sm">
//                   <Users size={30} />
//                 </div>

//               <div>
//                   <h1 className="text-2xl font-[900] text-[#25527E] tracking-tight">إدارة الكادر الطبي</h1>
//                   <p className="text-[#4A7299] text-sm font-bold mt-1 tracking-wide">التحكم في طلبات الانضمام وصلاحيات موظفي الرواد</p>
//                 </div>
//               </div>

//               <div className="relative z-10 flex flex-col md:flex-row items-center gap-4">
//                 <div className="relative group">
//                   <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-[#4A7299] w-5 h-5 transition-colors group-focus-within:text-[#25527E]" />
//                   <input 
//                     type="text" 
//                     placeholder="ابحث بالاسم أو المسمى..." 
//                     className="pr-12 pl-4 py-3.5 rounded-2xl border-none bg-white/80 backdrop-blur-md shadow-sm focus:ring-2 focus:ring-[#25527E]/20 outline-none w-72 transition-all font-bold text-sm text-[#25527E]"
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                   />
//                 </div>
//                 <button className="flex items-center gap-2 px-6 py-3.5 bg-[#25527E] text-white rounded-2xl font-black text-xs hover:bg-[#1a3a5a] transition-all shadow-lg shadow-blue-900/10 active:scale-95">
//                   <UserPlus className="w-4 h-4" /> إضافة موظف
//                 </button>
//               </div>
//             </div>

//             {/* 🔥 TABS */}
//             <div className="flex gap-2 bg-gray-50 p-2 rounded-3xl w-fit border shadow-sm">
//               {[
//                 { id: 'pending', label: 'معلقة', icon: Clock },
//                 { id: 'accepted', label: 'نشطة', icon: BadgeCheck },
//                 { id: 'rejected', label: 'مرفوضة', icon: XCircle },
//                 { id: 'super', label: 'سوبر', icon: Crown }
//               ].map(tab => (
//                   <button
//                   key={tab.id}
//                   onClick={() => setActiveTab(tab.id)} // حذف (tab.id as any)
//                   className={`flex items-center gap-2 px-8 py-3 rounded-[1.4rem] font-black text-xs transition-all duration-300 ${
//                     activeTab === tab.id 
//                     ? 'bg-white text-[#25527E] shadow-sm border border-gray-100' 
//                     : 'text-gray-400 hover:text-[#25527E]'
//                   }`}
//                 >
//                   <tab.icon className="w-4 h-4" />
//                   {tab.label}
//                 </button>
//               ))}
//             </div>

//             {/* 🔥 LOADING */}
//             {loading && (
//               <div className="grid md:grid-cols-3 gap-6">
//                 {[...Array(6)].map((_, i) => (
//                   <div key={i} className="p-6 bg-white rounded-3xl animate-pulse">
//                     <div className="h-4 bg-gray-200 mb-4 rounded w-1/2"></div>
//                     <div className="h-3 bg-gray-200 mb-2 rounded"></div>
//                     <div className="h-10 bg-gray-200 rounded"></div>
//                   </div>
//                 ))}
//               </div>
//             )}

//             {/* 🔥 EMPTY */}
//             {!loading && filteredUsers.length === 0 && (
//               <div className="text-center py-24 bg-[#F8FAFF] rounded-3xl border border-dashed">
//                 <Users size={40} className="mx-auto text-gray-300 mb-4" />
//                 <h3 className="font-black text-[#25527E]">لا يوجد بيانات</h3>
//                 <p className="text-gray-400 text-sm">لا يوجد مستخدمين ضمن هذا القسم</p>
//               </div>
//             )}

//             {/* 🔥 USERS */}
//             {!loading && filteredUsers.length > 0 && (
//               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

//                 {filteredUsers.map(user => (
//                   <div key={user.id} className="group bg-white rounded-[2.5rem] p-6 border shadow-sm hover:shadow-xl transition flex flex-col">

//                     {/* HEADER */}
//                     <div className="flex justify-between mb-6">

//                       <div className="flex gap-4 items-center">
//                         <div className="w-14 h-14 rounded-2xl bg-[#F8FAFF] flex items-center justify-center font-black text-[#25527E]">
//                           {user.name[0]}
//                         </div>

//                         <div>
//                           <h3 className="font-black text-[#25527E]">{user.name}</h3>

//                           <span className={`text-[10px] px-3 py-1 rounded-lg ${getRoleStyle(user.role)}`}>
//                             {getRoleLabel(user.role)}
//                           </span>
//                         </div>
//                       </div>

//                       {activeTab === "super" && (
//                         <Crown className="text-indigo-500" />
//                       )}
//                     </div>

//                     {/* EMAIL */}
//                     <div className="text-xs text-gray-500 bg-gray-50 p-3 rounded-xl mb-6 flex gap-2">
//                       <Mail size={14} />
//                       {user.email}
//                     </div>

//                     {/* STATUS */}
//                     <div className="mb-6">
//                       <span className={`text-xs px-3 py-1 rounded-full ${getStatusStyle()}`}>
//                         {getStatusLabel()}
//                       </span>
//                     </div>

//                     {/* ACTIONS */}
//                     <div className="mt-auto flex gap-2">

//                       {activeTab === "pending" && (
//                         <>
//                           <button onClick={() => handleAccept(user.id)}
//                             className="flex-1 bg-green-600 text-white py-2 rounded-xl text-xs font-bold">
//                             قبول
//                           </button>

//                           <button onClick={() => handleReject(user.id)}
//                             className="bg-red-100 text-red-500 px-3 rounded-xl">
//                             رفض
//                           </button>
//                         </>
//                       )}

//                       {activeTab === "accepted" && user.role === "doctor" && (
//                         <button onClick={() => handlePromote(user.id)}
//                           className="w-full bg-[#25527E] text-white py-2 rounded-xl text-xs font-bold">
//                           ترقية / تخفيض
//                         </button>
//                       )}

//                     </div>

//                   </div>
//                 ))}

//               </div>
//             )}

//           </div>
//   );
// }

///////////////////////

// import { Users, Search, CheckCircle2, XCircle, Crown, Clock } from "lucide-react";
// import { useAccountsManager } from "../hooks/useAccountsManager";

// export function AccountManagement() {
//   const { state, actions } = useAccountsManager();

//   return (
//     <div className="p-8 space-y-8 bg-[#F8FAFC] min-h-screen font-['Cairo']" dir="rtl">

//       {/* 🔷 HEADER */}
//       <div className="flex justify-between items-center bg-white p-6 rounded-3xl shadow-sm border">
//         <div className="flex items-center gap-4">
//           <div className="w-14 h-14 bg-[#25527E] text-white rounded-2xl flex items-center justify-center">
//             <Users />
//           </div>
//           <div>
//             <h1 className="font-black text-xl text-[#25527E]">إدارة الحسابات</h1>
//             <p className="text-gray-400 text-sm">إدارة المستخدمين والصلاحيات</p>
//           </div>
//         </div>

//         {/* 🔍 SEARCH */}
//         <div className="relative">
//           <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
//           <input
//             placeholder="بحث..."
//             className="pr-10 pl-4 py-2 rounded-xl bg-gray-50 border outline-none text-sm"
//           />
//         </div>
//       </div>

//       {/* 🔷 TABS */}
//       <div className="flex gap-2 bg-white p-2 rounded-2xl w-fit shadow-sm">
//         {[
//           { id: "pending", label: "قيد الانتظار", icon: Clock },
//           { id: "accepted", label: "نشط", icon: CheckCircle2 },
//           { id: "rejected", label: "مرفوض", icon: XCircle },
//           { id: "super", label: "سوبر", icon: Crown }
//         ].map(tab => (
//           <button
//             key={tab.id}
//             onClick={() => actions.changeTab(tab.id)}
//             className={`flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-bold transition
//               ${state.activeTab === tab.id 
//                 ? "bg-[#25527E] text-white" 
//                 : "text-gray-400 hover:text-[#25527E]"}
//             `}
//           >
//             <tab.icon size={16} />
//             {tab.label}
//           </button>
//         ))}
//       </div>

//       {/* 🔷 LOADING */}
//       {state.loading && (
//         <div className="grid md:grid-cols-3 gap-6">
//           {[...Array(6)].map((_, i) => (
//             <div key={i} className="h-32 bg-gray-100 rounded-2xl animate-pulse" />
//           ))}
//         </div>
//       )}

//       {/* 🔷 EMPTY */}
//       {!state.loading && state.users.length === 0 && (
//         <div className="text-center py-20 text-gray-400">
//           لا يوجد مستخدمين
//         </div>
//       )}

//       {/* 🔷 CARDS */}
//       {!state.loading && state.users.length > 0 && (
//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

//           {state.users.map(user => (
//             <div
//               key={user.id}
//               className="bg-white p-6 rounded-3xl border shadow-sm hover:shadow-lg transition flex flex-col"
//             >

//               {/* 🔹 USER HEADER */}
//               <div className="flex items-center gap-4 mb-4">
//                 <div className="w-12 h-12 bg-[#F0F7FF] rounded-xl flex items-center justify-center font-bold text-[#25527E]">
//                   {user.name[0]}
//                 </div>

//                 <div>
//                   <h3 className="font-black text-[#25527E]">{user.name}</h3>
//                   <p className="text-xs text-gray-400">{user.email}</p>
//                 </div>
//               </div>

//               {/* 🔹 ROLE */}
//               <span className={`text-xs px-3 py-1 rounded-lg w-fit mb-4
//                 ${user.role === "doctor"
//                   ? "bg-blue-50 text-blue-600"
//                   : "bg-purple-50 text-purple-600"}
//               `}>
//                 {user.role === "doctor" ? "طبيب" : "سكرتير"}
//               </span>

//               {/* 🔹 ACTIONS */}
//               <div className="mt-auto flex gap-2">

//                 {state.activeTab === "pending" && (
//                   <>
//                     <button
//                       onClick={() => actions.handleAction(user.id, "accept")}
//                       className="flex-1 bg-green-500 text-white py-2 rounded-xl text-xs font-bold hover:bg-green-600"
//                     >
//                       قبول
//                     </button>

//                     <button
//                       onClick={() => actions.handleAction(user.id, "reject")}
//                       className="bg-red-100 text-red-500 px-3 rounded-xl"
//                     >
//                       رفض
//                     </button>
//                   </>
//                 )}

//                 {state.activeTab === "accepted" && user.role === "doctor" && (
//                   <button
//                     onClick={() => actions.handleAction(user.id, "promote")}
//                     className="w-full bg-[#25527E] text-white py-2 rounded-xl text-xs font-bold"
//                   >
//                     ترقية
//                   </button>
//                 )}

//               </div>

//             </div>
//           ))}

//         </div>
//       )}

//     </div>
//   );
// }









// import React from 'react';
// import {
//   Mail, Search,
//   XCircle, Clock,
//   Users, BadgeCheck, Crown, UserPlus
// } from 'lucide-react';
// import { useAccountsManager } from '../../hooks/SuperDoctor/useAccountsManager'; 

// export function AccountManagement() {
//   const { state, actions } = useAccountsManager();
//   const { 
//     filteredUsers, 
//     loading, 
//     activeTab, 
//     searchTerm, 
//     actionLoading 
//   } = state;

//   const { 
//     setActiveTab, 
//     setSearchTerm, 
//     handleAction ,
//     actionLoadingId
//   } = actions;

//   function getRoleLabel(role) {
//     return role === "doctor" ? "طبيب متخصص" : "إداري";
//   }

//   function getRoleStyle(role) {
//     return role === "doctor"
//       ? "bg-blue-50 text-[#25527E]"
//       : "bg-purple-50 text-purple-600";
//   }

//   function getStatusStyle() {
//     switch (activeTab) {
//       case "pending": return "bg-amber-50 text-amber-600";
//       case "accepted": return "bg-green-50 text-green-600";
//       case "rejected": return "bg-red-50 text-red-600";
//       case "super": return "bg-indigo-50 text-indigo-600";
//       default: return "";
//     }
//   }

//   function getStatusLabel() {
//     switch (activeTab) {
//       case "pending": return "قيد المراجعة";
//       case "accepted": return "نشط ومفعل";
//       case "rejected": return "مرفوض";
//       case "super": return "سوبر دكتور";
//       default: return "";
//     }
//   }

//   return (
//     <div className="p-8 space-y-10 min-h-screen font-['Cairo'] text-right" dir="rtl">

//       {/* 🔥 HEADER */}
//       <div className="flex flex-col lg:flex-row justify-between items-center gap-6 bg-gradient-to-l from-[#F0F7FF] to-[#E0E7FF] p-10 rounded-[3rem] border border-blue-50">
//         <div className="flex items-center gap-5">
//           <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-[#25527E] shadow-sm">
//             <Users size={30} />
//           </div>
//           <div>
//             <h1 className="text-2xl font-[900] text-[#25527E] tracking-tight">إدارة الكادر الطبي</h1>
//             <p className="text-[#4A7299] text-sm font-bold mt-1 tracking-wide">التحكم في طلبات الانضمام وصلاحيات موظفي الرواد</p>
//           </div>
//         </div>

//         <div className="relative z-10 flex flex-col md:flex-row items-center gap-4">
//           <div className="relative group">
//             <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-[#4A7299] w-5 h-5 transition-colors group-focus-within:text-[#25527E]" />
//             <input 
//               type="text" 
//               value={searchTerm}
//               placeholder="ابحث بالاسم أو المسمى..." 
//               className="pr-12 pl-4 py-3.5 rounded-2xl border-none bg-white/80 backdrop-blur-md shadow-sm focus:ring-2 focus:ring-[#25527E]/20 outline-none w-72 transition-all font-bold text-sm text-[#25527E]"
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
//           <button className="flex items-center gap-2 px-6 py-3.5 bg-[#25527E] text-white rounded-2xl font-black text-xs hover:bg-[#1a3a5a] transition-all shadow-lg shadow-blue-900/10 active:scale-95">
//             <UserPlus className="w-4 h-4" /> إضافة موظف
//           </button>
//         </div>
//       </div>

//       {/* 🔥 TABS */}
//       <div className="flex gap-2 bg-gray-50 p-2 rounded-3xl w-fit border shadow-sm">
//         {[
//           { id: 'pending', label: 'معلقة', icon: Clock },
//           { id: 'accepted', label: 'نشطة', icon: BadgeCheck },
//           { id: 'rejected', label: 'مرفوضة', icon: XCircle },
//           { id: 'super', label: 'سوبر', icon: Crown }
//         ].map(tab => (
//           <button
//             key={tab.id}
//             onClick={() => setActiveTab(tab.id)}
//             className={`flex items-center gap-2 px-8 py-3 rounded-[1.4rem] font-black text-xs transition-all duration-300 ${
//               activeTab === tab.id 
//               ? 'bg-white text-[#25527E] shadow-sm border border-gray-100' 
//               : 'text-gray-400 hover:text-[#25527E]'
//             }`}
//           >
//             <tab.icon className="w-4 h-4" />
//             {tab.label}
//           </button>
//         ))}
//       </div>

//       {/* 🔥 LOADING */}
//       {loading && (
//         <div className="grid md:grid-cols-3 gap-6">
//           {[...Array(6)].map((_, i) => (
//             <div key={i} className="p-6 bg-white rounded-3xl animate-pulse border">
//               <div className="h-4 bg-gray-200 mb-4 rounded w-1/2"></div>
//               <div className="h-3 bg-gray-200 mb-2 rounded"></div>
//               <div className="h-10 bg-gray-200 rounded"></div>
//             </div>
//           ))}
//         </div>
//       )}

//       {/* 🔥 EMPTY */}
//       {!loading && filteredUsers.length === 0 && (
//         <div className="text-center py-24 bg-[#F8FAFF] rounded-3xl border border-dashed">
//           <Users size={40} className="mx-auto text-gray-300 mb-4" />
//           <h3 className="font-black text-[#25527E]">لا يوجد بيانات</h3>
//           <p className="text-gray-400 text-sm">لا يوجد مستخدمين ضمن هذا القسم</p>
//         </div>
//       )}

//       {/* 🔥 USERS GRID */}
//       {!loading && filteredUsers.length > 0 && (
//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {filteredUsers.map(user => (
//             <div key={user.id} className="group bg-white rounded-[2.5rem] p-6 border shadow-sm hover:shadow-xl transition flex flex-col">
              
//               {/* CARD HEADER */}
//               <div className="flex justify-between mb-6">
//                 <div className="flex gap-4 items-center">
//                   <div className="w-14 h-14 rounded-2xl bg-[#F8FAFF] flex items-center justify-center font-black text-[#25527E]">
//                     {user.name ? user.name[0] : '?'}
//                   </div>
//                   <div>
//                     <h3 className="font-black text-[#25527E]">{user.name}</h3>
//                     <span className={`text-[10px] px-3 py-1 rounded-lg ${getRoleStyle(user.role)}`}>
//                       {getRoleLabel(user.role)}
//                     </span>
//                   </div>
//                 </div>
//                 {activeTab === "super" && <Crown className="text-indigo-500" />}
//               </div>

//               {/* EMAIL */}
//               <div className="text-xs text-gray-500 bg-gray-50 p-3 rounded-xl mb-6 flex gap-2">
//                 <Mail size={14} />
//                 {user.email}
//               </div>
//               <div className="text-xs text-gray-500 space-y-1 mb-4">
//                 <div>📞 {user.phone}</div>
//                 <div>👤 {user.gender === "male" ? "ذكر" : "أنثى"}</div>
//               </div>

//               {/* STATUS BADGE */}
//               <div className="mb-6">
//                 <span className={`text-xs px-3 py-1 rounded-full ${
//                   user.status === "pending"
//                     ? "bg-amber-50 text-amber-600"
//                     : user.status === "approved"
//                     ? "bg-green-50 text-green-600"
//                     : user.status === "rejected"
//                     ? "bg-red-50 text-red-600"
//                     : "bg-indigo-50 text-indigo-600"
//                 }`}>
//                   {user.status === "pending"
//                     ? "قيد المراجعة"
//                     : user.status === "approved"
//                     ? "نشط"
//                     : user.status === "rejected"
//                     ? "مرفوض"
//                     : "سوبر دكتور"}
//                 </span>
//               </div>

//               {/* CARD ACTIONS */}
//               <div className="mt-auto flex gap-2">
//                 {activeTab === "pending" && (
//                   <>
//                     <button 
//                       disabled={actionLoading}
//                       onClick={() => handleAction(user.id, "accept")}
//                       className="flex-1 bg-green-600 text-white py-2 rounded-xl text-xs font-bold disabled:opacity-50"
//                     >
//                       قبول
//                     </button>
//                     <button 
//                       disabled={actionLoading}
//                       onClick={() => handleAction(user.id, "reject")}
//                       className="bg-red-100 text-red-500 px-3 rounded-xl disabled:opacity-50"
//                     >
//                       رفض
//                     </button>
//                   </>
//                 )}

//                 {user.role === "doctor" && activeTab === "accepted" && (
//   <button
//     disabled={actionLoadingId === user.id}
//     onClick={() => handleAction(user.id, "promote")}
//     className="w-full bg-[#25527E] text-white py-2 rounded-xl text-xs font-bold disabled:opacity-50"
//   >
//     {actionLoadingId === user.id ? "جاري..." : "ترقية"}
//   </button>
// )}

// {user.role === "super_doctor" && (
//   <button
//     disabled={actionLoadingId === user.id}
//     onClick={() => handleAction(user.id, "promote")}
//     className="w-full bg-indigo-600 text-white py-2 rounded-xl text-xs font-bold disabled:opacity-50"
//   >
//     {actionLoadingId === user.id ? "جاري..." : "تخفيض"}
//   </button>
// )}
                
//                 {/* ملاحظة: يمكنك إضافة أزرار لبقية الحالات هنا إذا دعت الحاجة مستقبلاً */}
//               </div>

//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// import React, { useState } from 'react';
// import {
//   Mail, Search, XCircle, Clock, Users,
//   BadgeCheck, Crown, UserPlus, MoreVertical,
//   CheckCircle2, ArrowDownCircle, ArrowUpCircle
// } from 'lucide-react';
// import { useAccountsManager } from '../../hooks/SuperDoctor/useAccountsManager';

// export function AccountManagement() {
//   const { state, actions } = useAccountsManager();
//   const [openMenuId, setOpenMenuId] = useState(null);

//   const { filteredUsers, loading, activeTab, searchTerm, actionLoadingId } = state;
//   const { setActiveTab, setSearchTerm, handleAction } = actions;

//   const triggerAction = (id, type) => {
//     handleAction(id, type);
//     setOpenMenuId(null);
//   };

//   return (
//     <div className="p-8 space-y-4 min-h-screen font-['Cairo'] text-right" dir="rtl">
      
//       {/* 1 البحث وإضافة موظف */}
//       <div className="flex flex-col md:flex-row justify-between items-center gap-4 pb-4">
//         <div>
//              <h1 className="text-2xl font-[900] text-[#25527E] tracking-tight">إدارة الكادر الطبي</h1>
//              <p className="text-[#4A7299] text-sm font-bold mt-1 tracking-wide">التحكم في طلبات الانضمام وصلاحيات موظفي الرواد</p>
//            </div>        
//         <div className="flex items-center gap-3">
//           <div className="relative group">
//             <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
//             <input
//               type="text"
//               value={searchTerm}
//               placeholder="البحث..."
//               className="pr-10 pl-4 py-2 rounded-xl border border-gray-200 bg-gray-50/50 focus:ring-2 focus:ring-blue-100 outline-none w-64 text-sm font-bold"
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
//           <button className="flex items-center gap-2 px-5 py-2 bg-[#25527E] text-white rounded-xl font-bold text-sm hover:opacity-90 transition-all shadow-md">
//             <UserPlus className="w-4 h-4" /> إضافة موظف
//           </button>
//         </div>
//       </div>

//       {/* 2. التابات  */}
//       <div className="flex items-center gap-8 border-b border-gray-100 mb-6">
//         {[
//           { id: 'all', label: 'الكل' },
//           { id: 'pending', label: 'المعلقة' },
//           { id: 'accepted', label: 'المقبولة' },
//           { id: 'rejected', label: 'المرفوضة' },
//           { id: 'super', label: 'سوبر دكتور' }
//         ].map(tab => (
//           <button
//             key={tab.id}
//             onClick={() => setActiveTab(tab.id)}
//             className={`pb-3 text-sm font-bold transition-all relative ${
//               activeTab === tab.id ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'
//             }`}
//           >
//             {tab.label}
//             {activeTab === tab.id && (
//               <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />
//             )}
//           </button>
//         ))}
//       </div>

//       {/* 3. الجدول */}
//       <div className="bg-white rounded-xl overflow-hidden border border-gray-100">
//         <table className="w-full text-right border-collapse">
//           <thead>
//             <tr className="bg-gray-50/50 text-[#4A7299] text-[13px] font-bold">
//               <th className="p-4 border-b">تفاصيل الموظف</th>
//               <th className="p-4 border-b">البريد الإلكتروني</th>
//               <th className="p-4 border-b">رقم الهاتف</th>
//               <th className="p-4 border-b">الجنس</th>
//               <th className="p-4 border-b">الحالة</th>
//               <th className="p-4 border-b"></th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-gray-50">
//             {!loading && filteredUsers.map((user) => (
//               <tr key={user.id} className="hover:bg-blue-50/20 transition-colors group">
//                 <td className="p-4">
//                   <div className="flex items-center gap-3">
//                     <div className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold text-xs ${user.role === 'doctor' || user.role === 'super_doctor' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>
//                       {user.role.includes('doctor') ? 'Dr' : 'Ad'}
//                     </div>
//                     <div>
//                       <div className="font-bold text-[#25527E] text-sm">{user.name}</div>
//                       <div className="text-[11px] text-gray-400 font-bold">
//                         {user.role === 'doctor' ? 'طبيب متخصص' : user.role === 'super_doctor' ? 'سوبر دكتور' : 'إداري'}
//                       </div>
//                     </div>
//                   </div>
//                 </td>

//                 <td className="p-4 text-sm text-gray-500 font-medium">{user.email}</td>
//                 <td className="p-4 text-sm text-gray-500 font-medium">{user.phone}</td>
//                 <td className="p-4 text-sm text-gray-500 font-medium">{user.gender === "male" ? "ذكر" : "أنثى"}</td>

//                 <td className="p-4">
//                   <span className={`px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1.5 w-fit ${
//                     user.status === "pending" ? "bg-amber-50 text-amber-600" :
//                     user.status === "approved" || user.status === "accepted" ? "bg-green-50 text-green-700" :
//                     user.status === "rejected" ? "bg-red-50 text-red-600" : "bg-indigo-50 text-indigo-600"
//                   }`}>
//                     <div className="w-1 h-1 rounded-full bg-current" />
//                     {user.status === "pending" ? "قيد المراجعة" : (user.status === "approved" || user.status === "accepted") ? "مقبول" : user.status === "rejected" ? "مرفوض" : "سوبر"}
//                   </span>
//                 </td>

//                 {/* 🔥 قسم الإجراءات - التركيز هنا */}
//                 <td className="p-4 text-center relative">
//                   <button 
//                     onClick={() => setOpenMenuId(openMenuId === user.id ? null : user.id)}
//                     className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-400"
//                   >
//                     <MoreVertical size={16} />
//                   </button>

//                   {openMenuId === user.id && (
//                     <div className="absolute left-0 mt-2 w-44 bg-white border border-gray-100 rounded-xl shadow-2xl z-50 py-1 shadow-blue-900/10">
                      
//                       {/* 1. الجميع (طبيب/سكرتيرة) في حالة "معلق" */}
//                       {user.status === "pending" && (
//                         <>
//                           <button onClick={() => triggerAction(user.id, "accept")} className="w-full px-4 py-2 text-right text-xs font-bold text-green-600 hover:bg-green-50 flex items-center gap-2">
//                             <CheckCircle2 size={14} /> قبول الطلب
//                           </button>
//                           <button onClick={() => triggerAction(user.id, "reject")} className="w-full px-4 py-2 text-right text-xs font-bold text-red-600 hover:bg-red-50 flex items-center gap-2">
//                             <XCircle size={14} /> رفض الطلب
//                           </button>
//                         </>
//                       )}

//                       {/* 2. فقط الطبيب (وليس السكرتيرة) في حالة "مقبول" للترقية */}
//                       {(user.status === "approved" || user.status === "accepted") && user.role === "doctor" && (
//                         <button onClick={() => triggerAction(user.id, "promote")} className="w-full px-4 py-2 text-right text-xs font-bold text-indigo-600 hover:bg-indigo-50 flex items-center gap-2">
//                           <ArrowUpCircle size={14} /> ترقية لسوبر دكتور
//                         </button>
//                       )}

//                       {/* 3. تخفيض الصلاحية إذا كان سوبر دكتور */}
//                       {(user.status === "super" || user.role === "super_doctor") && (
//                         <button onClick={() => triggerAction(user.id, "promote")} className="w-full px-4 py-2 text-right text-xs font-bold text-amber-600 hover:bg-amber-50 flex items-center gap-2">
//                           <ArrowDownCircle size={14} /> تخفيض الصلاحية
//                         </button>
//                       )}
                      
//                       {actionLoadingId === user.id && (
//                         <div className="px-4 py-2 text-[10px] text-blue-500 animate-pulse border-t text-center font-bold">جاري المعالجة...</div>
//                       )}
//                     </div>
//                   )}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// import React, { useState } from 'react';
// import {
//   Search, XCircle, UserPlus, MoreVertical,
//   CheckCircle2, ArrowDownCircle, ArrowUpCircle
// } from 'lucide-react';
// import { useAccountsManager } from '../../hooks/SuperDoctor/useAccountsManager';

// export function AccountManagement() {
//   const { state, actions } = useAccountsManager();
//   const [openMenuId, setOpenMenuId] = useState(null);
//   const [updatedRowId, setUpdatedRowId] = useState(null);

//   const { filteredUsers, loading, searchTerm, actionLoadingId, activeTab } = state;
//   const { setActiveTab, setSearchTerm, handleAction } = actions;

//   const triggerAction = async (id, type) => {
//     await handleAction(id, type);
//     setOpenMenuId(null);
//     setUpdatedRowId(id);

//     setTimeout(() => setUpdatedRowId(null), 1500);
//   };

//   return (
//     <div className="p-8 space-y-4 min-h-screen font-['Cairo'] text-right" dir="rtl">

//       {/* HEADER */}
//       <div className="flex flex-col md:flex-row justify-between items-center gap-4 pb-4">
//         <div>
//           <h1 className="text-2xl font-[900] text-[#25527E] tracking-tight">إدارة الكادر الطبي</h1>
//           <p className="text-[#4A7299] text-sm font-bold mt-1 tracking-wide">
//             التحكم في طلبات الانضمام وصلاحيات موظفي الرواد
//           </p>
//         </div>

//         <div className="flex items-center gap-3">
//           <div className="relative group">
//             <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
//             <input
//               type="text"
//               value={searchTerm}
//               placeholder="البحث..."
//               className="pr-10 pl-4 py-2 rounded-xl border border-gray-200 bg-gray-50/50 focus:ring-2 focus:ring-blue-100 outline-none w-64 text-sm font-bold"
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>

//           <button className="flex items-center gap-2 px-5 py-2 bg-[#25527E] text-white rounded-xl font-bold text-sm hover:opacity-90 transition-all shadow-md">
//             <UserPlus className="w-4 h-4" /> إضافة موظف
//           </button>
//         </div>
//       </div>

//       {/* TABS */}
//       <div className="flex items-center gap-8 border-b border-gray-100 mb-6">
//         {[
//           { id: 'pending', label: 'المعلقة' },
//           { id: 'accepted', label: 'المقبولة' },
//           { id: 'rejected', label: 'المرفوضة' },
//           { id: 'super', label: 'سوبر دكتور' }
//         ].map(tab => (
//           <button
//             key={tab.id}
//             onClick={() => setActiveTab(tab.id)}
//             className={`pb-3 text-sm font-bold transition-all relative ${
//               activeTab === tab.id
//                 ? 'text-blue-600'
//                 : 'text-gray-400 hover:text-gray-600'
//             }`}
//           >
//             {tab.label}
//             {activeTab === tab.id && (
//               <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />
//             )}
//           </button>
//         ))}
//       </div>

//       {/* TABLE */}
//       <div className="bg-white rounded-xl border border-gray-100 shadow-sm">

//         {/* TOP LOADING BAR */}
//         {loading && (
//           <div className="h-1 w-full bg-blue-100 overflow-hidden rounded mb-2">
//             <div className="h-full bg-blue-500 animate-pulse w-1/3"></div>
//           </div>
//         )}

//         <table className="w-full text-right border-collapse">
//           <thead>
//             <tr className="bg-gray-50/50 text-[#4A7299] text-[13px] font-bold">
//               <th className="p-4 border-b">تفاصيل الموظف</th>
//               <th className="p-4 border-b">البريد الإلكتروني</th>
//               <th className="p-4 border-b">رقم الهاتف</th>
//               <th className="p-4 border-b">الجنس</th>
//               <th className="p-4 border-b">الحالة</th>
//               <th className="p-4 border-b w-20">الإجراء</th>
//             </tr>
//           </thead>

//           <tbody className="divide-y divide-gray-50">

//             {/* LOADING */}
//             {loading && (
//               [...Array(5)].map((_, i) => (
//                 <tr key={i} className="animate-pulse opacity-70">
//                   <td className="p-4"><div className="h-4 bg-gray-200 rounded w-32"></div></td>
//                   <td className="p-4"><div className="h-4 bg-gray-200 rounded w-40"></div></td>
//                   <td className="p-4"><div className="h-4 bg-gray-200 rounded w-24"></div></td>
//                   <td className="p-4"><div className="h-4 bg-gray-200 rounded w-16"></div></td>
//                   <td className="p-4"><div className="h-4 bg-gray-200 rounded w-20"></div></td>
//                   <td className="p-4"><div className="h-4 bg-gray-200 rounded w-10 mx-auto"></div></td>
//                 </tr>
//               ))
//             )}

//             {/* EMPTY */}
//             {!loading && filteredUsers.length === 0 && (
//               <tr>
//                 <td colSpan="6" className="text-center py-16 text-gray-400 font-bold">
//                   لا يوجد طلبات حالياً
//                 </td>
//               </tr>
//             )}

//             {/* DATA */}
//             {!loading && filteredUsers.map((user, index) => (
//               <tr
//                 key={user.id}
//                 className={`transition-all duration-300 ease-in-out group ${
//                   actionLoadingId === user.id
//                     ? "opacity-50 pointer-events-none bg-gray-50"
//                     : updatedRowId === user.id
//                     ? "bg-green-50 ring-1 ring-green-200"
//                     : "hover:bg-blue-50/20"
//                 }`}
//               >

//                 {/* USER */}
//                 <td className="p-4">
//                   <div className="flex items-center gap-3">
//                     <div className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold text-xs ${
//                       user.role?.includes('doctor')
//                         ? 'bg-blue-100 text-blue-700'
//                         : 'bg-purple-100 text-purple-700'
//                     }`}>
//                       {user.role?.includes('doctor') ? 'Dr' : 'Ad'}
//                     </div>

//                     <div>
//                       <div className="font-bold text-[#25527E] text-sm">{user.name}</div>
//                       <div className="text-[11px] text-gray-400 font-bold">
//                         {user.role === 'doctor'
//                           ? 'طبيب متخصص'
//                           : user.role === 'super_doctor'
//                           ? 'سوبر دكتور'
//                           : 'إداري'}
//                       </div>
//                     </div>
//                   </div>
//                 </td>

//                 {/* EMAIL */}
//                 <td className="p-4 text-sm text-gray-500 font-medium">{user.email}</td>

//                 {/* PHONE */}
//                 <td className="p-4 text-sm text-gray-500 font-medium">{user.phone}</td>

//                 {/* GENDER */}
//                 <td className="p-4 text-sm text-gray-500 font-medium">
//                   {user.gender === "male" ? "ذكر" : "أنثى"}
//                 </td>

//                 {/* STATUS */}
//                 <td className="p-4">
//                   <span className={`px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1.5 w-fit ${
//                     user.status === "pending"
//                       ? "bg-amber-50 text-amber-600"
//                       : (user.status === "approved" || user.status === "accepted")
//                       ? "bg-green-50 text-green-700"
//                       : user.status === "rejected"
//                       ? "bg-red-50 text-red-600"
//                       : "bg-indigo-50 text-indigo-600"
//                   }`}>
//                     <div className="w-1 h-1 rounded-full bg-current" />
//                     {user.status === "pending"
//                       ? "قيد المراجعة"
//                       : (user.status === "approved" || user.status === "accepted")
//                       ? "مقبول"
//                       : user.status === "rejected"
//                       ? "مرفوض"
//                       : "سوبر"}
//                   </span>
//                 </td>

//                 {/* ACTIONS */}
//                 <td className="p-4 text-center relative overflow-visible">
//                   <button
//                     onClick={() => setOpenMenuId(openMenuId === user.id ? null : user.id)}
//                     className="p-2 hover:bg-gray-100 rounded-lg transition-all duration-200 hover:scale-105 text-gray-400"
//                   >
//                     <MoreVertical size={16} />
//                   </button>

//                   {openMenuId === user.id && (
//                     <>
//                       <div className="fixed inset-0 z-40" onClick={() => setOpenMenuId(null)} />

//                       <div className={`absolute left-0 w-44 bg-white border border-gray-100 rounded-xl shadow-2xl z-50 py-1 animate-in fade-in zoom-in-95 duration-150 
//                         ${(index >= filteredUsers.length - 2 && filteredUsers.length > 2)
//                           ? "bottom-full mb-2"
//                           : "top-full mt-1"
//                         }`}>

//                         {user.status === "pending" && (
//                           <>
//                             <button onClick={() => triggerAction(user.id, "accept")} className="w-full px-4 py-2 text-right text-xs font-bold text-green-600 hover:bg-green-50 flex items-center gap-2">
//                               <CheckCircle2 size={14} /> قبول الطلب
//                             </button>

//                             <button onClick={() => triggerAction(user.id, "reject")} className="w-full px-4 py-2 text-right text-xs font-bold text-red-600 hover:bg-red-50 flex items-center gap-2">
//                               <XCircle size={14} /> رفض الطلب
//                             </button>
//                           </>
//                         )}

//                         {(user.status === "approved" || user.status === "accepted") && user.role === "doctor" && (
//                           <button onClick={() => triggerAction(user.id, "promote")} className="w-full px-4 py-2 text-right text-xs font-bold text-indigo-600 hover:bg-indigo-50 flex items-center gap-2">
//                             <ArrowUpCircle size={14} /> ترقية لسوبر دكتور
//                           </button>
//                         )}

//                         {user.role === "super_doctor" && (
//                           <button onClick={() => triggerAction(user.id, "promote")} className="w-full px-4 py-2 text-right text-xs font-bold text-amber-600 hover:bg-amber-50 flex items-center gap-2">
//                             <ArrowDownCircle size={14} /> تخفيض الصلاحية
//                           </button>
//                         )}

//                         {actionLoadingId === user.id && (
//                           <div className="flex justify-center py-2 border-t mt-1">
//                             <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
//                           </div>
//                         )}

//                       </div>
//                     </>
//                   )}
//                 </td>

//               </tr>
//             ))}

//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }


// import React, { useState } from 'react';
// import {
//   Search, XCircle, UserPlus, MoreVertical, CheckCircle2, 
//   ArrowDownCircle, ArrowUpCircle, LayoutGrid, List, Mail, Phone
// } from 'lucide-react';
// import { useAccountsManager } from '../../hooks/SuperDoctor/useAccountsManager';

// export function AccountManagement() {
//   const { state, actions } = useAccountsManager();
//   const [openMenuId, setOpenMenuId] = useState(null);
//   const [updatedRowId, setUpdatedRowId] = useState(null);
//   const [viewType, setViewType] = useState('table');
//   const { filteredUsers, loading, searchTerm, actionLoadingId, activeTab } = state;
//   const { setActiveTab, setSearchTerm, handleAction } = actions;

//   // دالة الأكشن المسؤولة عن التنفيذ (تأكدت من مطابقتها لكودك)
//   const triggerAction = async (id, type) => {
//     await handleAction(id, type);
//     setOpenMenuId(null);
//     setUpdatedRowId(id);
//     setTimeout(() => setUpdatedRowId(null), 1500);
//   };

//   return (
//     <div className="p-8 space-y-6 min-h-screen font-['Cairo'] text-right bg-[#F8FAFC]" dir="rtl">

//       {/* Header & Search */}
//       <div className="flex flex-col md:flex-row justify-between items-center gap-4">
//         <div>
//           <h1 className="text-2xl font-[900] text-[#25527E]">إدارة الكادر الطبي</h1>
//           <p className="text-[#4A7299] text-sm font-bold">التحكم في طلبات الانضمام وصلاحيات موظفي الرواد</p>
//         </div>

//         <div className="flex items-center gap-3">
//           <div className="relative group">
//             <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
//             <input
//               type="text"
//               value={searchTerm}
//               placeholder="البحث..."
//               className="pr-10 pl-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-100 outline-none w-64 text-sm font-bold"
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
//           <div className="flex items-center bg-white border border-gray-200 p-1 rounded-xl">
//             <button onClick={() => setViewType('table')} className={`p-2 rounded-lg ${viewType === 'table' ? 'bg-[#25527E] text-white' : 'text-gray-400'}`}><List size={18}/></button>
//             <button onClick={() => setViewType('grid')} className={`p-2 rounded-lg ${viewType === 'grid' ? 'bg-[#25527E] text-white' : 'text-gray-400'}`}><LayoutGrid size={18}/></button>
//           </div>
//         </div>
//       </div>

//       {/* Tabs */}
//       <div className="flex items-center gap-8 border-b border-gray-100 mb-6 overflow-x-auto whitespace-nowrap scrollbar-hide">
//         {[
//           { id: 'pending', label: 'المعلقة' },
//           { id: 'accepted', label: 'المقبولة' },
//           { id: 'rejected', label: 'المرفوضة' },
//           { id: 'super', label: 'سوبر دكتور' }
//         ].map(tab => (
//           <button
//             key={tab.id}
//             onClick={() => setActiveTab(tab.id)}
//             className={`pb-3 text-sm font-bold transition-all relative ${activeTab === tab.id ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
//           >
//             {tab.label}
//             {activeTab === tab.id && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />}
//           </button>
//         ))}
//       </div>

//       {/* Main Content */}
//       {viewType === 'table' ? (
//         <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
//           <table className="w-full text-right">
//             <thead>
//               <tr className="bg-gray-50 text-[#4A7299] text-[13px] font-bold">
//                 <th className="p-4 border-b">الموظف</th>
//                 <th className="p-4 border-b">البريد</th>
//                 <th className="p-4 border-b">الحالة</th>
//                 <th className="p-4 border-b w-20">الإجراء</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-gray-50">
//               {filteredUsers.map((user, index) => (
//                 <tr key={user.id} className={`transition-all ${actionLoadingId === user.id ? "opacity-50" : updatedRowId === user.id ? "bg-green-50" : "hover:bg-blue-50/20"}`}>
//                   <td className="p-4 flex items-center gap-3">
//                     <div className="w-9 h-9 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">{user.name.charAt(0)}</div>
//                     <div>
//                       <div className="font-bold text-[#25527E] text-sm">{user.name}</div>
//                       <div className="text-[10px] text-gray-400 font-bold uppercase">{user.role}</div>
//                     </div>
//                   </td>
//                   <td className="p-4 text-sm text-gray-500">{user.email}</td>
//                   <td className="p-4">
//                     <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${user.status === "pending" ? "bg-amber-50 text-amber-600" : "bg-green-50 text-green-700"}`}>
//                       {user.status === "pending" ? "مراجعة" : "مقبول"}
//                     </span>
//                   </td>
//                   <td className="p-4 relative">
//                     <button onClick={() => setOpenMenuId(openMenuId === user.id ? null : user.id)} className="p-2 text-gray-400"><MoreVertical size={16}/></button>
//                     {openMenuId === user.id && (
//                       <div className={`absolute left-0 w-44 bg-white border border-gray-100 rounded-xl shadow-xl z-50 py-1 ${index >= filteredUsers.length - 2 ? "bottom-full mb-2" : "top-full mt-1"}`}>
//                         {/* هنا استعدتُ منطق الأكشنز بالكامل */}
//                         {user.status === "pending" && (
//                           <>
//                             <button onClick={() => triggerAction(user.id, "accept")} className="w-full px-4 py-2 text-right text-xs font-bold text-green-600 hover:bg-green-50 flex items-center gap-2 transition-colors"><CheckCircle2 size={14} /> قبول الطلب</button>
//                             <button onClick={() => triggerAction(user.id, "reject")} className="w-full px-4 py-2 text-right text-xs font-bold text-red-600 hover:bg-red-50 flex items-center gap-2 transition-colors"><XCircle size={14} /> رفض الطلب</button>
//                           </>
//                         )}
//                         {(user.status === "approved" || user.status === "accepted") && user.role === "doctor" && (
//                           <button onClick={() => triggerAction(user.id, "promote")} className="w-full px-4 py-2 text-right text-xs font-bold text-indigo-600 hover:bg-indigo-50 flex items-center gap-2"><ArrowUpCircle size={14} /> ترقية لسوبر</button>
//                         )}
//                         {user.role === "super_doctor" && (
//                           <button onClick={() => triggerAction(user.id, "promote")} className="w-full px-4 py-2 text-right text-xs font-bold text-amber-600 hover:bg-amber-50 flex items-center gap-2"><ArrowDownCircle size={14} /> تخفيض صلاحية</button>
//                         )}
//                       </div>
//                     )}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       ) : (
//         /* Grid View مع الأكشنز أيضاً */
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {filteredUsers.map((user) => (
//             <div key={user.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative group">
//               <div className="absolute left-4 top-4">
//                  <button onClick={() => setOpenMenuId(openMenuId === user.id ? null : user.id)} className="text-gray-300 hover:text-blue-600"><MoreVertical size={18}/></button>
//                  {openMenuId === user.id && (
//                     <div className="absolute left-0 mt-2 w-40 bg-white border border-gray-100 rounded-xl shadow-xl z-50 py-1">
//                         {user.status === "pending" ? (
//                            <button onClick={() => triggerAction(user.id, "accept")} className="w-full px-4 py-2 text-right text-[11px] font-bold text-green-600 flex items-center gap-2">قبول</button>
//                         ) : (
//                            <button onClick={() => triggerAction(user.id, "promote")} className="w-full px-4 py-2 text-right text-[11px] font-bold text-indigo-600 flex items-center gap-2">تعديل الصلاحية</button>
//                         )}
//                     </div>
//                  )}
//               </div>
//               <div className="flex flex-col items-center">
//                 <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-500 flex items-center justify-center text-xl font-bold mb-4">{user.name.charAt(0)}</div>
//                 <h3 className="font-bold text-[#25527E]">{user.name}</h3>
//                 <p className="text-[10px] text-gray-400 font-bold uppercase mb-4">{user.role}</p>
//                 <div className="w-full text-xs text-gray-500 space-y-1 text-center border-t pt-4">
//                   <div className="flex items-center justify-center gap-2"><Mail size={12}/> {user.email}</div>
//                   <div className="flex items-center justify-center gap-2"><Phone size={12}/> {user.phone}</div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

import React from 'react';

import {
  Search,
  XCircle,
  Users,
  Shield,
  UserCheck,
  Clock,
  UserPlus,
} from 'lucide-react';

import { useAccountsManager } from '../../hooks/SuperDoctor/useAccountsManager';
import { UserCard } from '../../components/AccountManagement/UserCard';
import { ACCOUNT_TABS } from '../../shared/constants/roleRoutes';

export function AccountManagement() {
  const { state, actions } = useAccountsManager();
  const {
    filteredUsers,
    loading,
    searchTerm,
    actionLoadingId,
    activeTab,
  } = state;
  
  const {
    setActiveTab,
    setSearchTerm,
    handleAction,
  } = actions;

  const tabs = [
    {
      id: ACCOUNT_TABS.PENDING,
      label: 'المعلقة',
      icon: Clock,
    },
    {
      id: ACCOUNT_TABS.ACCEPTED,
      label: 'المقبولة',
      icon: UserCheck,
    },
    {
      id: ACCOUNT_TABS.REJECTED,
      label: 'المرفوضة',
      icon: XCircle,
    },
    {
      id: ACCOUNT_TABS.SUPER,
      label: 'سوبر دكتور',
      icon: Shield,
    },
  ];

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">

        <div className="relative w-16 h-16">
          <div className="absolute inset-0 border-4 border-[#25527E]/10 rounded-full shadow-inner"></div>

          <div className="absolute inset-0 border-4 border-[#25527E] border-t-transparent rounded-full animate-spin"></div>
        </div>

        <p className="text-[#25527E] font-black animate-pulse font-['Cairo']">
          جاري جلب بيانات الكادر...
        </p>
      </div>
    );
  }

  return (
    <div
      className="p-6 lg:p-8 space-y-8 min-h-screen font-['Cairo'] text-right bg-[#F8FAFC]"
      dir="rtl"
    >

      {/* HEADER */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 bg-gradient-to-l from-[#F0F7FF] to-[#E0E7FF] p-10 rounded-[2.5rem] shadow-sm border border-blue-50 relative overflow-hidden">

        <div className="relative z-10 flex items-center gap-6">

          <div className="w-16 h-16 bg-white rounded-[1.8rem] shadow-sm flex items-center justify-center text-[#25527E] border border-blue-100">
            <Users className="w-8 h-8" />
          </div>

          <div>
            <h1 className="text-3xl font-[900] text-[#25527E] tracking-tight">
              إدارة الكادر الطبي
            </h1>

            <p className="text-[#4A7299] text-md font-bold mt-1">
              التحكم في طلبات الانضمام وصلاحيات موظفي الرواد
            </p>
          </div>
        </div>

        <div className="relative z-10 flex flex-col md:flex-row items-center gap-4">

          <div className="relative group">

            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-[#4A7299] w-6 h-6 transition-colors group-focus-within:text-[#25527E]" />

            <input
              type="text"
              placeholder="ابحث بالاسم أو البريد..."
              className="pr-12 pl-4 py-3.5 rounded-2xl border-none bg-white/80 backdrop-blur-md shadow-sm focus:ring-2 focus:ring-[#25527E]/20 outline-none w-72 transition-all font-bold text-md text-[#25527E]"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <button className="flex items-center gap-2 px-6 py-3.5 bg-[#25527E] text-white rounded-2xl font-black text-md hover:bg-[#1a3a5a] transition-all shadow-lg shadow-blue-900/10 active:scale-95">

            <UserPlus className="w-5 h-5" />

            إضافة موظف
          </button>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-[1.5rem] shadow-sm border border-gray-100 overflow-hidden">

        {/* TABS */}
        <div className="p-6 border-b border-gray-50 bg-gray-50/20 flex items-center gap-2 overflow-x-auto scrollbar-hide">

          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-md font-black transition-all ${
                activeTab === tab.id
                  ? 'bg-[#25527E] text-white shadow-lg shadow-blue-900/20'
                  : 'text-gray-500 hover:bg-white hover:text-[#25527E]'
              }`}
            >

              <tab.icon size={14} />

              {tab.label}
            </button>
          ))}
        </div>

        {/* USERS */}
        <div className="divide-y divide-gray-50">

          {filteredUsers?.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              activeTab={activeTab}
              actionLoadingId={actionLoadingId}
              handleAction={handleAction}
            />
          ))}
        </div>

        {/* EMPTY */}
        {filteredUsers?.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 bg-white">

            <div className="p-5 bg-gray-50 rounded-full mb-4">
              <Users size={40} className="text-gray-200" />
            </div>

            <h2 className="text-[#25527E] font-black">
              لا توجد بيانات متاحة حالياً
            </h2>

            <p className="text-gray-400 text-sm font-bold mt-1">
              تأكد من اختيار التبويب الصحيح أو جرب البحث مرة أخرى
            </p>
          </div>
        )}
      </div>
    </div>
  );
}