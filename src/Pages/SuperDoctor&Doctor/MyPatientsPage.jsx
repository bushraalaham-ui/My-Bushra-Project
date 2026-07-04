// import { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { 
//   Search, Filter, Eye, Edit, Users, Activity, 
//   Heart, Clock, FileText, ClipboardList
// } from 'lucide-react';
// import { patients, getCurrentUser, users } from '../../data/medicalCenterData';

// export function MyPatientsPage() {
//   const currentUser = getCurrentUser();
//   const [searchTerm, setSearchTerm] = useState('');
//   const [statusFilter, setStatusFilter] = useState('all');
//   const [doctorFilter, setDoctorFilter] = useState('all');
//   const navigate = useNavigate();

//   // 1. تصفية المرضى بناءً على الصلاحيات
//   const myPatients = currentUser?.role === 'super_doctor' 
//     ? patients 
//     : patients.filter(p => p.assignedDoctorId === currentUser?.id);

//   // 2. البحث والفلترة المتقدمة
//   const filteredPatients = myPatients.filter(patient => {
//     const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                          patient.diagnosis.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesStatus = statusFilter === 'all' || patient.status === statusFilter;
//     const matchesDoctor = doctorFilter === 'all' || patient.assignedDoctorId === doctorFilter;
    
//     return matchesSearch && matchesStatus && matchesDoctor;
//   });

//   // 3. الإحصائيات العلوية
//   const stats = [
//     { label: 'إجمالي المرضى', value: myPatients.length, color: '#25527E', icon: Users },
//     { label: 'تحت العلاج', value: myPatients.filter(p => p.status === 'تحت العلاج').length, color: '#059669', icon: Activity },
//     { label: 'متابعة', value: myPatients.filter(p => p.status === 'متابعة').length, color: '#F59E0B', icon: Clock },
//     { label: 'حالات نشطة', value: myPatients.filter(p => p.status === 'نشط').length, color: '#8B5CF6', icon: Heart },
//   ];

//   return (
//     <div className="p-8 space-y-8 min-h-screen bg-white font-['Cairo'] text-right" dir="rtl">
      
//       {/* بطاقات الإحصائيات */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         {stats.map((stat) => (
//           <div key={stat.label} className="bg-white rounded-[2rem] p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all group relative overflow-hidden">
//             <div className="flex items-center gap-5">
//               <div className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all" style={{ backgroundColor: `${stat.color}10` }}>
//                 <stat.icon className="w-7 h-7" style={{ color: stat.color }} />
//               </div>
//               <div>
//                 <p className="text-[10px] font-black text-gray-400 uppercase mb-1">{stat.label}</p>
//                 <p className="text-2xl font-black text-[#25527E]">{stat.value}</p>
//               </div>
//             </div>
//             <div className="absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-500" style={{ backgroundColor: stat.color }} />
//           </div>
//         ))}
//       </div>

//       {/* منطقة البحث والفلترة */}
//       <div className="bg-white rounded-[2.5rem] p-6 shadow-sm border border-gray-50 space-y-4">
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           <div className="relative">
//             <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
//             <input
//               type="text"
//               placeholder="ابحث باسم المريض أو التشخيص..."
//               className="w-full pr-12 pl-4 py-3 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-[#25527E]/10 font-bold text-sm outline-none"
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>

//           <select
//             className="pr-4 pl-10 py-3 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-[#25527E]/10 font-bold text-sm appearance-none outline-none"
//             onChange={(e) => setStatusFilter(e.target.value)}
//           >
//             <option value="all">جميع الحالات</option>
//             <option value="نشط">نشط</option>
//             <option value="تحت العلاج">تحت العلاج</option>
//             <option value="متابعة">متابعة</option>
//             <option value="محول">محول</option>
//           </select>

//           {/* فلتر الأطباء يظهر للسوبر طبيب فقط */}
//           {currentUser?.role === 'super_doctor' && (
//             <select
//               className="pr-4 pl-10 py-3 bg-[#F0F7FF] text-[#25527E] rounded-2xl border-none focus:ring-2 focus:ring-[#25527E]/10 font-black text-sm appearance-none outline-none"
//               onChange={(e) => setDoctorFilter(e.target.value)}
//             >
//               <option value="all">كل أطباء المركز</option>
//               {users.filter(u => u.role === 'doctor').map(doc => (
//                 <option key={doc.id} value={doc.id}>{doc.name}</option>
//               ))}
//             </select>
//           )}
//         </div>
//       </div>

//       {/* الجدول */}
//       <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-50 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-right">
//             <thead>
//               <tr className="bg-gray-50/50 border-b border-gray-100">
//                 <th className="px-6 py-5 text-xs font-black text-[#25527E]">المريض</th>
//                 <th className="px-6 py-5 text-xs font-black text-[#25527E]">التشخيص</th>
//                 <th className="px-6 py-5 text-xs font-black text-[#25527E]">الطبيب</th>
//                 <th className="px-6 py-5 text-xs font-black text-[#25527E]">الحالة</th>
//                 <th className="px-6 py-5 text-xs font-black text-[#25527E] text-center">الإجراءات</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-gray-50">
//               {filteredPatients.map((patient) => (
//                 <tr 
//                   key={patient.id} 
//                   onClick={() => navigate(`/patients/${patient.id}`)} 
//                   className="hover:bg-blue-50/50 transition-all group cursor-pointer active:scale-[0.99] transform"
//                 >
//                   <td className="px-6 py-5">
//                     <div className="flex items-center gap-3">
//                       <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#25527E] to-[#4A7299] text-white flex items-center justify-center font-black text-xs shadow-md">
//                         {patient.name[0]}
//                       </div>
//                       <div>
//                         <p className="font-black text-[#25527E] text-sm group-hover:underline transition-all">
//                           {patient.name}
//                         </p>
//                         <p className="text-[10px] text-gray-400 font-bold">ملف رقم: {patient.id.slice(0,8)}</p>
//                       </div>
//                     </div>
//                   </td>

//                   <td className="px-6 py-5 font-bold text-xs text-gray-500">
//                     {patient.diagnosis}
//                   </td>

//                   <td className="px-6 py-5">
//                     <span className="text-[10px] font-black text-[#4A7299] bg-[#F0F7FF] px-3 py-1 rounded-lg border border-blue-100">
//                       {patient.assignedDoctorName}
//                     </span>
//                   </td>

//                   <td className="px-6 py-5">
//                     <span className={`px-3 py-1 rounded-full text-[10px] font-black ${
//                       patient.status === 'تحت العلاج' ? 'bg-green-50 text-green-600' : 
//                       patient.status === 'نشط' ? 'bg-purple-50 text-purple-600' : 'bg-amber-50 text-amber-600'
//                     }`}>
//                       {patient.status}
//                     </span>
//                   </td>

//                   <td className="px-6 py-5" onClick={(e) => e.stopPropagation()}> 
//                     <div className="flex items-center justify-center gap-2">
//                       <button className="p-2 bg-gray-50 text-[#25527E] rounded-xl hover:bg-[#25527E] hover:text-white transition-all">
//                         <FileText className="w-4 h-4" />
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }


// import { useNavigate } from 'react-router-dom';
// import { 
//   Search, Users, Activity, Heart, Clock, FileText, Loader2, Mail, Phone
// } from 'lucide-react';
// import { usePatients } from '../../hooks/Doctor/useDoctorPatients';
// import { useState, useEffect, useMemo } from 'react';

// export function MyPatientsPage() {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [debouncedSearch, setDebouncedSearch] = useState('');
//   const navigate = useNavigate();

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setDebouncedSearch(searchTerm);
//     }, 500); 
//     return () => clearTimeout(timer);
//   }, [searchTerm]);

//   const { data, isLoading, isFetching } = usePatients(debouncedSearch);
//   const patientsList = data || [];

//   const stats = useMemo(() => [
//     { label: 'إجمالي المرضى', value: patientsList.length, color: '#25527E', icon: Users },
//     { label: 'سجلات طبية', value: patientsList.filter(p => p.medical_record).length, color: '#059669', icon: Activity },
//     { label: 'بانتظار طبيب', value: patientsList.filter(p => !p.doctor).length, color: '#F59E0B', icon: Clock },
//     { label: 'حالات نشطة', value: patientsList.filter(p => p.status === 'approved').length, color: '#8B5CF6', icon: Heart },
//   ], [patientsList]);

//   if (isLoading && !isFetching) return (
//     <div className="h-screen flex items-center justify-center">
//       <Loader2 className="w-10 h-10 animate-spin text-[#25527E]" />
//     </div>
//   );

//   return (
//     <div className="p-8 space-y-8 min-h-screen font-['Cairo'] text-right bg-[#F8FAFC]" dir="rtl">
      
//       {/* بطاقات الإحصائيات */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         {stats.map((stat) => (
//           <div key={stat.label} className="bg-white rounded-[2rem] p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all group relative overflow-hidden">
//             <div className="flex items-center gap-5">
//               <div className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all" style={{ backgroundColor: `${stat.color}10` }}>
//                 <stat.icon className="w-7 h-7" style={{ color: stat.color }} />
//               </div>
//               <div>
//                 <p className="text-[11px] font-bold text-gray-400 uppercase mb-1">{stat.label}</p>
//                 <p className="text-2xl font-black text-[#25527E]">{stat.value}</p>
//               </div>
//             </div>
//             <div className="absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-500" style={{ backgroundColor: stat.color }} />
//           </div>
//         ))}
//       </div>

//       {/* منطقة البحث */}
//       <div className="bg-white rounded-[2.5rem] p-6 shadow-sm border border-gray-50">
//         <div className="relative max-w-md">
//           <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
//           <input
//             type="text"
//             placeholder="ابحث باسم المريض..."
//             className="w-full pr-12 pl-4 py-3 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-[#25527E]/10 font-bold text-sm outline-none transition-all"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />
//         </div>
//       </div>

//       {/* الجدول */}
//       <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-50 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-right border-collapse">
//             <thead>
//               <tr className="bg-gray-50/50 border-b border-gray-100">
//                 <th className="px-6 py-5 text-xs font-black text-[#25527E] w-32">رقم السجل</th>
//                 <th className="px-6 py-5 text-xs font-black text-[#25527E]">المريض</th>
//                 <th className="px-6 py-5 text-xs font-black text-[#25527E]">معلومات التواصل</th>
//                 <th className="px-6 py-5 text-xs font-black text-[#25527E]">الطبيب المشرف</th>
//                 <th className="px-6 py-5 text-xs font-black text-[#25527E] text-center">الإجراءات</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-gray-50">
//               {patientsList.map((patient) => (
//                 <tr 
//                   key={patient.id} 
//                   onClick={() => navigate(`/patients/${patient.id}`)} 
//                   className="hover:bg-blue-50/40 transition-all group cursor-pointer"
//                 >
//                   {/* رقم السجل */}
//                   <td className="px-6 py-5 text-center">
//                     <span className="font-mono font-bold text-[#25527E] bg-blue-50 px-3 py-1.5 rounded-xl text-[11px] border border-blue-100/50">
//                       {patient.medical_record?.id ? `#${String(patient.medical_record.id).padStart(3, '0')}` : "---"}
//                     </span>
//                   </td>

//                   {/* المريض + العمر */}
//                   <td className="px-6 py-5">
//                     <div className="flex items-center gap-4">
//                       <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#25527E] to-[#4A7299] text-white flex items-center justify-center font-black text-sm shadow-sm">
//                         {patient.profile_image ? (
//                           <img src={patient.profile_image} alt="" className="w-full h-full object-cover rounded-2xl" />
//                         ) : (
//                           <span className="uppercase">{patient.name[0]}</span>
//                         )}
//                       </div>
//                       <div className="flex flex-col">
//                         <span className="font-black text-[#25527E] text-sm mb-0.5">{patient.name}</span>
//                         <span className="text-[10px] font-bold text-gray-400 bg-gray-100 self-start px-2 py-0.5 rounded-md">
//                            {patient.age ? `${patient.age} سنة` : "العمر غير محدد"}
//                         </span>
//                       </div>
//                     </div>
//                   </td>

//                   {/* التواصل (إيميل + هاتف) */}
//                   <td className="px-6 py-5">
//                     <div className="space-y-1.5">
//                       <div className="flex items-center gap-2 text-gray-500 group-hover:text-[#25527E] transition-colors">
//                         <Mail className="w-3.5 h-3.5" />
//                         <span className="text-[11px] font-bold">{patient.email}</span>
//                       </div>
//                       <div className="flex items-center gap-2 text-gray-400">
//                         <Phone className="w-3.5 h-3.5" />
//                         <span className="text-[11px] font-bold tracking-wider">{patient.phone || "لا يوجد رقم"}</span>
//                       </div>
//                     </div>
//                   </td>

//                   {/* الطبيب المشرف */}
//                   <td className="px-6 py-5">
//                     {patient.doctor ? (
//                       <div className="flex items-center gap-2">
//                         <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
//                         <div className="flex flex-col">
//                           <span className="text-[11px] font-black text-[#25527E] leading-tight">{patient.doctor.name}</span>
//                           <span className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter">{patient.doctor.specialization}</span>
//                         </div>
//                       </div>
//                     ) : (
//                       <span className="text-[10px] font-bold text-gray-300 border border-dashed border-gray-200 px-3 py-1 rounded-lg">
//                         قيد التخصيص
//                       </span>
//                     )}
//                   </td>

//                   {/* الإجراءات */}
//                   <td className="px-6 py-5 text-center" onClick={(e) => e.stopPropagation()}> 
//                     <button 
//                       onClick={() => navigate(`/patients/${patient.id}`)}
//                       className="inline-flex items-center justify-center p-2.5 bg-gray-50 text-[#25527E] rounded-2xl hover:bg-[#25527E] hover:text-white hover:rotate-6 transition-all shadow-sm active:scale-90"
//                     >
//                       <FileText className="w-4 h-4" />
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>

//           {patientsList.length === 0 && !isLoading && (
//             <div className="py-24 flex flex-col items-center justify-center space-y-4">
//               <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center">
//                 <Users className="w-8 h-8 text-gray-200" />
//               </div>
//               <p className="text-gray-400 font-bold text-sm">لم نجد أي مريض بهذا الاسم</p>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }


// import { useNavigate } from 'react-router-dom';
// import {
//   Search,
//   Users,
//   Activity,
//   Heart,
//   Clock,
//   FileText,
//   Loader2,
//   Mail,
//   Phone,
//   ChevronLeft
// } from 'lucide-react';
// import { usePatients } from '../../hooks/Doctor/useDoctorPatients';
// import { useState, useEffect } from 'react';

// export function MyPatientsPage() {
//   const navigate = useNavigate();
//   const [searchTerm, setSearchTerm] = useState('');
//   const [debouncedSearch, setDebouncedSearch] = useState('');

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setDebouncedSearch(searchTerm);
//     }, 500);

//     return () => clearTimeout(timer);
//   }, [searchTerm]);

//   const {
//     patients,
//     stats,
//     isLoading,
//     isFetching,
//   } = usePatients(debouncedSearch);

//   if (isLoading && !isFetching) {
//     return (
//       <div className="h-screen flex items-center justify-center bg-[#F8FAFC]">
//         <Loader2 className="w-10 h-10 animate-spin text-[#25527E]" />
//       </div>
//     );
//   }

//   return (
//     <div
//       className="min-h-screen bg-[#F8FAFC] p-6 lg:p-8 space-y-6 font-['Cairo']"
//       dir="rtl"
//     >

//       {/* ================= STATS ================= */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

//         <StatCard
//           title="إجمالي المرضى"
//           value={stats.totalPatients}
//           icon={Users}
//           color="blue"
//         />

//         <StatCard
//           title="السجلات الطبية"
//           value={stats.medicalRecords}
//           icon={Activity}
//           color="green"
//         />

//         <StatCard
//           title="بانتظار طبيب"
//           value={stats.waitingDoctor}
//           icon={Clock}
//           color="orange"
//         />

//         <StatCard
//           title="الحالات النشطة"
//           value={stats.activeCases}
//           icon={Heart}
//           color="purple"
//         />
//       </div>

//       {/* ================= TABLE ================= */}
//       <div className="bg-white border border-gray-100 rounded-[2rem] shadow-sm overflow-hidden">

//         {/* Table Header */}
//         <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">

//           <div>
//             <h3 className="text-[17px] font-black text-[#25527E]">
//               قائمة المرضى
//             </h3>

//             <p className="text-xs text-gray-400 mt-1 font-medium">
//               عدد المرضى الحالي: {patients.length}
//             </p>
//           </div>


//             {/* Search */}
//         <div className="relative w-full lg:w-[360px]">
//           <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />

//           <input
//             type="text"
//             placeholder="ابحث باسم المريض..."
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             className="
//               w-full
//               pr-11
//               pl-4
//               h-12
//               rounded-2xl
//               border border-gray-200
//               bg-white
//               text-sm
//               font-medium
//               outline-none
//               transition-all
//               focus:ring-4
//               focus:ring-[#25527E]/10
//               focus:border-[#25527E]
//             "
//           />
//         </div>
//         </div>

//         {/* Table */}
//         <div className="overflow-x-auto">
//           <table className="w-full min-w-[950px]">
//             <thead>
//               <tr className="border-b border-gray-100 bg-gray-50/70">

//                 <th className="px-6 py-4 text-xs font-black text-[#25527E] text-right">
//                   رقم السجل
//                 </th>

//                 <th className="px-6 py-4 text-xs font-black text-[#25527E] text-right">
//                   المريض
//                 </th>

//                 <th className="px-6 py-4 text-xs font-black text-[#25527E] text-right">
//                   التواصل
//                 </th>

//                 <th className="px-6 py-4 text-xs font-black text-[#25527E] text-right">
//                   الطبيب المشرف
//                 </th>

//                 <th className="px-6 py-4 text-xs font-black text-[#25527E] text-center">
//                   التفاصيل
//                 </th>
//               </tr>
//             </thead>

//             <tbody className="divide-y divide-gray-100">

//               {patients.map((patient) => (
//                 <tr
//                   key={patient.id}
//                   onClick={() => navigate(`/patients/${patient.id}`)}
//                   className="
//                     group
//                     hover:bg-[#F8FBFF]
//                     transition-all
//                     cursor-pointer
//                   "
//                 >
//                   {/* Record ID */}
//                   <td className="px-6 py-5">
//                     <div className="flex justify-start">
//                       <span className="
//                         px-3
//                         py-1.5
//                         rounded-xl
//                         bg-[#25527E]/5
//                         border border-[#25527E]/10
//                         text-[#25527E]
//                         text-[11px]
//                         font-black
//                         font-mono
//                       ">
//                         {patient.medical_record?.id
//                           ? `#${String(patient.medical_record.id).padStart(3, '0')}`
//                           : '---'}
//                       </span>
//                     </div>
//                   </td>

//                   {/* Patient */}
//                   <td className="px-6 py-5">

//                     <div className="flex items-center gap-4">

//                       {/* Avatar */}
//                       <div className="
//                         w-12
//                         h-12
//                         rounded-2xl
//                         overflow-hidden
//                         bg-gradient-to-br
//                         from-[#25527E]
//                         to-[#4A7299]
//                         flex
//                         items-center
//                         justify-center
//                         text-white
//                         font-black
//                         shadow-sm
//                       ">
//                         {patient.profile_image ? (
//                           <img
//                             src={patient.profile_image}
//                             alt={patient.name}
//                             className="w-full h-full object-cover"
//                           />
//                         ) : (
//                           <span>
//                             {patient.name?.charAt(0)}
//                           </span>
//                         )}
//                       </div>

//                       {/* Info */}
//                       <div className="flex flex-col">
//                         <span className="text-sm font-black text-[#25527E]">
//                           {patient.name}
//                         </span>

//                         <span className="
//                           mt-1
//                           w-fit
//                           px-2
//                           py-0.5
//                           rounded-md
//                           bg-gray-100
//                           text-[10px]
//                           font-bold
//                           text-gray-500
//                         ">
//                           {patient.age
//                             ? `${patient.age} سنة`
//                             : 'العمر غير محدد'}
//                         </span>
//                       </div>
//                     </div>
//                   </td>

//                   {/* Contact */}
//                   <td className="px-6 py-5">

//                     <div className="space-y-2">

//                       <div className="flex items-center gap-2 text-gray-500">
//                         <Mail className="w-3.5 h-3.5" />

//                         <span className="text-[11px] font-semibold">
//                           {patient.email}
//                         </span>
//                       </div>

//                       <div className="flex items-center gap-2 text-gray-400">
//                         <Phone className="w-3.5 h-3.5" />

//                         <span className="text-[11px] font-semibold tracking-wide">
//                           {patient.phone || 'لا يوجد رقم'}
//                         </span>
//                       </div>
//                     </div>
//                   </td>

//                   {/* Doctor */}
//                   <td className="px-6 py-5">

//                     {patient.doctor ? (
//                       <div className="flex items-center gap-3">

//                         <div className="
//                           w-2
//                           h-2
//                           rounded-full
//                           bg-emerald-500
//                           shadow-[0_0_10px_rgba(16,185,129,0.5)]
//                         " />

//                         <div className="flex flex-col">

//                           <span className="text-[11px] font-black text-[#25527E]">
//                             {patient.doctor.name}
//                           </span>

//                           <span className="text-[10px] text-gray-400 font-semibold">
//                             {patient.doctor.specialization}
//                           </span>
//                         </div>
//                       </div>
//                     ) : (
//                       <span className="
//                         inline-flex
//                         items-center
//                         px-3
//                         py-1
//                         rounded-lg
//                         border border-dashed border-gray-200
//                         text-[10px]
//                         font-bold
//                         text-gray-400
//                       ">
//                         قيد التخصيص
//                       </span>
//                     )}
//                   </td>

//                   {/* Action */}
//                   <td
//                     className="px-6 py-5 text-center"
//                     onClick={(e) => e.stopPropagation()}
//                   >
//                     <button
//                       onClick={() => navigate(`/patients/${patient.id}`)}
//                       className="
//                         inline-flex
//                         items-center
//                         gap-1.5
//                         px-4
//                         py-2
//                         rounded-xl
//                         bg-[#25527E]/5
//                         text-[#25527E]
//                         hover:bg-[#25527E]
//                         hover:text-white
//                         transition-all
//                         font-bold
//                         text-xs
//                       "
//                     >
//                       عرض

//                       <ChevronLeft className="w-4 h-4" />
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>

//           {/* Empty */}
//           {patients.length === 0 && !isLoading && (
//             <div className="py-24 flex flex-col items-center justify-center">

//               <div className="
//                 w-20
//                 h-20
//                 rounded-full
//                 bg-gray-50
//                 flex
//                 items-center
//                 justify-center
//                 mb-5
//               ">
//                 <Users className="w-9 h-9 text-gray-200" />
//               </div>

//               <h3 className="text-sm font-black text-gray-500">
//                 لا يوجد مرضى
//               </h3>

//               <p className="text-xs text-gray-400 mt-2 font-medium">
//                 لم يتم العثور على نتائج مطابقة
//               </p>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ================= COMPONENTS ================= */

// function StatCard({ title, value, icon: Icon, color }) {

//   const themes = {
//     blue: {
//       bg: 'bg-[#EFF6FF]',
//       text: 'text-[#25527E]',
//     },

//     green: {
//       bg: 'bg-[#ECFDF5]',
//       text: 'text-[#059669]',
//     },

//     orange: {
//       bg: 'bg-[#FFF7ED]',
//       text: 'text-[#EA580C]',
//     },

//     purple: {
//       bg: 'bg-[#F5F3FF]',
//       text: 'text-[#7C3AED]',
//     },
//   };

//   return (
//     <div className="
//       bg-white
//       rounded-[1.8rem]
//       border border-gray-100
//       p-5
//       shadow-sm
//       hover:shadow-md
//       transition-all
//     ">
//       <div className="flex items-center justify-between">

//         <div>
//           <p className="text-[12px] font-bold text-gray-400 mb-2">
//             {title}
//           </p>

//           <h3 className="text-[28px] font-black text-[#25527E]">
//             {value}
//           </h3>
//         </div>

//         <div className={`
//           w-14
//           h-14
//           rounded-2xl
//           flex
//           items-center
//           justify-center
//           ${themes[color].bg}
//         `}>
//           <Icon className={`w-6 h-6 ${themes[color].text}`} />
//         </div>
//       </div>
//     </div>
//   );
// }


////////////////////////////////////////////////////////////////

// import { useNavigate } from 'react-router-dom';
// import {
//   Search, Users, Activity, Heart, Clock, Loader2,
//   Mail, Phone, ChevronLeft, Calendar, Stethoscope, Filter, MoreVertical
// } from 'lucide-react';
// import { usePatients } from '../../hooks/Doctor/useDoctorPatients';
// import { useState, useEffect } from 'react';

// export function MyPatientsPage() {
//   const navigate = useNavigate();
//   const [searchTerm, setSearchTerm] = useState('');
//   const [debouncedSearch, setDebouncedSearch] = useState('');
//   const [timeFilter, setTimeFilter] = useState('weekly');

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setDebouncedSearch(searchTerm);
//     }, 500);
//     return () => clearTimeout(timer);
//   }, [searchTerm]);

//   const { patients, stats, isLoading, isFetching } = usePatients(debouncedSearch);

//   if (isLoading && !isFetching) {
//     return (
//       <div className="h-screen flex items-center justify-center bg-[#F8FAFC]">
//         <Loader2 className="w-10 h-10 animate-spin text-[#25527E]" />
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-[#F8FAFC] p-6 lg:p-8 space-y-6 font-['Cairo']" dir="rtl">
      
//       {/* 1. إحصائيات علوية (Stats) */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
//         <StatCard title="إجمالي المرضى" value={stats.totalPatients} icon={Users} color="blue" />
//         <StatCard title="السجلات الطبية" value={stats.medicalRecords} icon={Activity} color="green" />
//         <StatCard title="بانتظار طبيب" value={stats.waitingDoctor} icon={Clock} color="orange" />
//         <StatCard title="الحالات النشطة" value={stats.activeCases} icon={Heart} color="purple" />
//       </div>

//       {/* 2. حاوية القائمة الرئيسية (مطابقة للصورة) */}
//       <div className="bg-white rounded-[24px] border border-gray-100 shadow-sm overflow-hidden">
        
//         {/* هيدر القائمة: العنوان + البحث + الفلترة */}
//         <div className="p-6 border-b border-gray-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//           <div className="flex items-center gap-3">
//             <div className="p-2 bg-[#25527E]/5 rounded-lg text-[#25527E]">
//               <Users size={20} />
//             </div>
//             <h3 className="text-xl font-black text-[#25527E]">قائمة المرضى</h3>
//           </div>

//           <div className="flex items-center gap-3 w-full md:w-auto">
//             {/* البحث (مطابق للصورة) */}
//             <div className="relative flex-1 md:w-64">
//               <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 w-4 h-4" />
//               <input 
//                 type="text" 
//                 placeholder="البحث باسم المريض/ID" 
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="w-full bg-gray-50 border border-gray-100 rounded-xl py-2 pr-10 pl-4 text-sm outline-none focus:ring-2 focus:ring-[#25527E]/10 transition-all font-bold"
//               />
//             </div>
            
//             {/* الفلترة الزمنية (Dropdown) */}
//             <select 
//               className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-2 text-sm font-bold text-gray-600 outline-none cursor-pointer"
//               value={timeFilter}
//               onChange={(e) => setTimeFilter(e.target.value)}
//             >
//               <option value="daily">يومي</option>
//               <option value="weekly">أسبوعي</option>
//               <option value="monthly">شهري</option>
//             </select>

//             <button className="p-2 bg-gray-50 border border-gray-100 rounded-xl text-gray-400 hover:text-[#25527E]">
//               <Filter size={18} />
//             </button>
//           </div>
//         </div>

//         {/* الجدول الحديث (Modern Table) */}
//         <div className="overflow-x-auto">
//           <table className="w-full text-right border-collapse">
//             <thead>
//               <tr className="text-[#25527E]/60 text-md font-black uppercase tracking-wider border-b border-gray-50 bg-gray-50/30">
//                 <th className="px-6 py-4">رقم السجل</th>
//                 <th className="px-6 py-4">المريض</th>
//                 <th className="px-6 py-4">معلومات التواصل</th>
//                 <th className="px-6 py-4">الطبيب المشرف</th>
//                 <th className="px-6 py-4 text-center">الإجراء</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-gray-50">
//               {patients.map((patient) => (
//                 <tr key={patient.id} className="hover:bg-gray-50/50 transition-colors group">
//                   {/* رقم السجل */}
//                   <td className="px-6 py-4 text-sm font-bold text-gray-400 font-mono">
//                     #{String(patient.medical_record?.id || 0).padStart(3, '0')}
//                   </td>

//                   {/* المريض (الصورة + الاسم) */}
//                   <td className="px-6 py-4">
//                     <div className="flex items-center gap-3">
//                       <div className="w-10 h-10 rounded-full bg-[#25527E]/10 border-2 border-white shadow-sm overflow-hidden flex items-center justify-center shrink-0">
//                         {patient.profile_image ? (
//                           <img src={patient.profile_image} className="w-full h-full object-cover" alt="p" />
//                         ) : (
//                           <span className="text-[#25527E] font-black text-sm">{patient.name?.charAt(0)}</span>
//                         )}
//                       </div>
//                       <span className="text-[15px] font-black text-[#25527E]">{patient.name}</span>
//                     </div>
//                   </td>

//                   {/* التواصل */}
//                   <td className="px-6 py-4">
//                     <div className="space-y-0.5">
//                       <div className="flex items-center gap-2 text-[14px] font-semibold text-gray-600">
//                         <Mail size={12} className="text-gray-300" />
//                         {patient.email}
//                       </div>
//                       <div className="flex items-center gap-2 text-[13px] font-bold text-gray-400">
//                         <Phone size={12} className="text-gray-300" />
//                         {patient.phone || '---'}
//                       </div>
//                     </div>
//                   </td>

//                   {/* الطبيب */}
//                   <td className="px-6 py-4">
//                     {patient.doctor ? (
//                       <div className="flex items-center gap-2">
//                         <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]"></div>
//                         <span className="text-[13px] font-bold text-gray-700">{patient.doctor.name}</span>
//                       </div>
//                     ) : (
//                       <span className="text-xs font-bold text-gray-300">غير مخصص</span>
//                     )}
//                   </td>

//                   {/* زر العرض (Action) */}
//                   <td className="px-6 py-4 text-center">
//                     <button 
//                       onClick={() => navigate(`/patients/${patient.id}`)}
//                       className="p-2 bg-gray-50 text-gray-400 rounded-lg hover:bg-[#25527E] hover:text-white transition-all shadow-sm"
//                     >
//                       <ChevronLeft size={18} />
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>

//           {/* حالة القائمة الفارغة */}
//           {patients.length === 0 && !isLoading && (
//             <div className="p-20 flex flex-col items-center justify-center text-center">
//               <Users className="w-12 h-12 text-gray-100 mb-4" />
//               <p className="text-gray-400 font-bold text-sm">لا يوجد مرضى مطابقين للبحث</p>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// {/* مكون كارد الإحصائيات (لم يتغير لضمان تناسق تطبيقك) */}
// function StatCard({ title, value, icon: Icon, color }) {
//   const themes = {
//     blue: { bg: 'bg-[#EFF6FF]', text: 'text-[#25527E]' },
//     green: { bg: 'bg-[#ECFDF5]', text: 'text-[#059669]' },
//     orange: { bg: 'bg-[#FFF7ED]', text: 'text-[#EA580C]' },
//     purple: { bg: 'bg-[#F5F3FF]', text: 'text-[#7C3AED]' },
//   };
//   return (
//     <div className="bg-white rounded-[24px] border border-gray-100 p-5 shadow-sm hover:shadow-md transition-all">
//       <div className="flex items-center justify-between">
//         <div>
//           <p className="text-lg font-bold text-[#25527E] mb-1">{title}</p>
//           <h3 className="text-2xl font-black text-[#25527E]">{value}</h3>
//         </div>
//         <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${themes[color].bg}`}>
//           <Icon className={`w-5 h-5 ${themes[color].text}`} />
//         </div>
//       </div>
//     </div>
//   );
// }


import { useNavigate } from 'react-router-dom';
import {
  Search, Users, Activity, Heart, Clock, Loader2,
  Mail, Phone, ChevronLeft, Calendar, Stethoscope, Filter, MoreVertical,
  ChevronRight
} from 'lucide-react';
import { usePatients } from '../../hooks/Doctor/useDoctorPatients';
import { useState, useEffect } from 'react';

export function MyPatientsPage() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [timeFilter, setTimeFilter] = useState('weekly');

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const { patients, stats, isLoading, isFetching } = usePatients(debouncedSearch);

  // 1. تعديل اللودينج ليكون دائرة تحميل احترافية في المنتصف
  if (isLoading && !isFetching) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-[#F8FAFC]">
        <div className="relative">
          {/* دائرة التحميل الخلفية */}
          <div className="w-16 h-16 border-4 border-[#25527E]/10 rounded-full"></div>
          {/* دائرة التحميل المتحركة */}
          <div className="w-16 h-16 border-4 border-t-[#25527E] rounded-full animate-spin absolute top-0 left-0"></div>
        </div>
        <p className="mt-4 font-bold text-[#25527E] animate-pulse italic">جاري تحميل بيانات المرضى...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6 lg:p-8 space-y-6 font-['Cairo']" dir="rtl">
      
      {/* 2. إحصائيات علوية (Stats) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard title="إجمالي المرضى" value={stats.totalPatients} icon={Users} color="blue" />
        <StatCard title="السجلات الطبية" value={stats.medicalRecords} icon={Activity} color="green" />
        <StatCard title="بانتظار طبيب" value={stats.waitingDoctor} icon={Clock} color="orange" />
        <StatCard title="الحالات النشطة" value={stats.activeCases} icon={Heart} color="purple" />
      </div>

      {/* 3. حاوية القائمة الرئيسية (مطابقة للصورة) */}
      <div className="bg-white rounded-[24px] border border-gray-100 shadow-sm overflow-hidden flex flex-col h-full">
        
        {/* هيدر القائمة: العنوان + البحث + الفلترة */}
        <div className="p-6 border-b border-gray-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#25527E]/5 rounded-lg text-[#25527E]">
              <Users size={20} />
            </div>
            <h3 className="text-xl font-black text-[#25527E]">قائمة المرضى</h3>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 w-4 h-4" />
              <input 
                type="text" 
                placeholder="البحث باسم المريض/ID" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-gray-50 border border-gray-100 rounded-xl py-2 pr-10 pl-4 text-sm outline-none focus:ring-2 focus:ring-[#25527E]/10 transition-all font-bold"
              />
            </div>
            
            <select 
              className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-2 text-sm font-bold text-gray-600 outline-none cursor-pointer"
              value={timeFilter}
              onChange={(e) => setTimeFilter(e.target.value)}
            >
              <option value="daily">يومي</option>
              <option value="weekly">أسبوعي</option>
              <option value="monthly">شهري</option>
            </select>

            <button className="p-2 bg-gray-50 border border-gray-100 rounded-xl text-gray-400 hover:text-[#25527E]">
              <Filter size={18} />
            </button>
          </div>
        </div>

        {/* 4. الجدول (السطر بالكامل قابل للضغط) */}
        <div className="overflow-x-auto">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="text-[#25527E]/60 text-md font-black uppercase tracking-wider border-b border-gray-50 bg-gray-50/30">
                <th className="px-6 py-4">رقم السجل</th>
                <th className="px-6 py-4">المريض</th>
                <th className="px-6 py-4">معلومات التواصل</th>
                <th className="px-6 py-4">الطبيب المشرف</th>
                <th className="px-6 py-4 text-center">الإجراء</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {patients.map((patient) => (
                <tr 
                  key={patient.id} 
                  onClick={() => navigate(`/PatientDetail`)} // جعل السطر بالكامل قابلاً للضغط
                  className="hover:bg-gray-50/80 transition-all cursor-pointer group"
                >
                  <td className="px-6 py-4 text-sm font-bold text-gray-400 font-mono">
                    #{String(patient.medical_record?.id || 0).padStart(3, '0')}
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#25527E]/10 border-2 border-white shadow-sm overflow-hidden flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                        {patient.profile_image ? (
                          <img src={patient.profile_image} className="w-full h-full object-cover" alt="p" />
                        ) : (
                          <span className="text-[#25527E] font-black text-sm">{patient.name?.charAt(0)}</span>
                        )}
                      </div>
                      <span className="text-[15px] font-black text-[#25527E]">{patient.name}</span>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2 text-[14px] font-semibold text-gray-600">
                        <Mail size={12} className="text-gray-300" />
                        {patient.email}
                      </div>
                      <div className="flex items-center gap-2 text-[13px] font-bold text-gray-400">
                        <Phone size={12} className="text-gray-300" />
                        {patient.phone || '---'}
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    {patient.doctor ? (
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]"></div>
                        <span className="text-[13px] font-bold text-gray-700">{patient.doctor.name}</span>
                      </div>
                    ) : (
                      <span className="text-xs font-bold text-gray-300">غير مخصص</span>
                    )}
                  </td>

                  <td className="px-6 py-4 text-center">
                    <div className="p-2 bg-gray-50 text-gray-400 rounded-lg group-hover:bg-[#25527E] group-hover:text-white transition-all shadow-sm inline-block">
                      <ChevronLeft size={18} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 5. التذييل (Pagination) - مطابق تماماً لصورة Oakridge */}
        <div className="p-6 border-t border-gray-50 flex items-center justify-between">
          <button className="flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-[#25527E] transition-colors">
            <ChevronRight size={18} />
            السابق
          </button>
          
          <div className="flex items-center gap-2">
            {[1, 2, 3, '...', 8, 9, 10].map((page, idx) => (
              <button 
                key={idx}
                className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${page === 1 ? 'bg-[#25527E] text-white' : 'text-gray-400 hover:bg-gray-100'}`}
              >
                {page}
              </button>
            ))}
          </div>

          <button className="flex items-center gap-2 text-sm font-bold text-gray-400 hover:text-[#25527E] transition-colors">
            التالي
            <ChevronLeft size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, color }) {
  const themes = {
    blue: { bg: 'bg-[#EFF6FF]', text: 'text-[#25527E]' },
    green: { bg: 'bg-[#ECFDF5]', text: 'text-[#059669]' },
    orange: { bg: 'bg-[#FFF7ED]', text: 'text-[#EA580C]' },
    purple: { bg: 'bg-[#F5F3FF]', text: 'text-[#7C3AED]' },
  };
  return (
    <div className="bg-white rounded-[24px] border border-gray-100 p-5 shadow-sm hover:shadow-md transition-all group">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-lg font-bold text-[#25527E] mb-1 group-hover:text-opacity-80 transition-all">{title}</p>
          <h3 className="text-2xl font-black text-[#25527E]">{value}</h3>
        </div>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${themes[color].bg} group-hover:scale-110 transition-transform`}>
          <Icon className={`w-5 h-5 ${themes[color].text}`} />
        </div>
      </div>
    </div>
  );
}