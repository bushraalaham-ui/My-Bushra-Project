// import { useState } from 'react';
// import { 
//   Stethoscope, Users, CalendarCheck, TrendingUp, 
//   MoreHorizontal, Star, Award, Filter,
//   ChevronLeft, LayoutGrid, Search
// } from 'lucide-react';
// import { users } from '../data/medicalCenterData';

// export function DoctorsManagement() {
//   // تصفية الأطباء فقط من البيانات
//   const doctorsList = users.filter(u => u.role === 'doctor');

//   return (
//     <div className="p-8 space-y-10 min-h-screen bg-white font-['Cairo'] text-right" dir="rtl">
      
//       {/* 1. Header المضيء الموحد للنظام */}
//       <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 bg-gradient-to-l from-[#F0F7FF] to-[#E0E7FF] p-10 rounded-[3.5rem] shadow-sm border border-blue-50 relative overflow-hidden">
//         <div className="relative z-10 flex items-center gap-6">
//           <div className="w-16 h-16 bg-white rounded-[1.8rem] shadow-sm flex items-center justify-center text-[#25527E] border border-blue-100">
//             <Stethoscope className="w-8 h-8" />
//           </div>
//           <div>
//             <h1 className="text-2xl font-[900] text-[#25527E] tracking-tight">إدارة الكادر الطبي والتقييم</h1>
//             <p className="text-[#4A7299] text-sm font-bold mt-1 tracking-wide">مراقبة أداء الأطباء وتوزيع الحالات والمواعيد</p>
//           </div>
//         </div>

//         <div className="relative z-10 flex items-center gap-4">
//            {/* إحصائية سريعة في الهيدر */}
//            <div className="hidden md:flex items-center gap-3 bg-white/50 backdrop-blur-sm px-6 py-3 rounded-2xl border border-white">
//               <Award className="w-5 h-5 text-amber-500" />
//               <div className="leading-tight">
//                  <p className="text-[10px] font-black text-gray-400 uppercase">أعلى تقييم اليوم</p>
//                  <p className="text-sm font-[900] text-[#25527E]">د. أحمد محمد (4.9)</p>
//               </div>
//            </div>
//         </div>
//       </div>

//       {/* 2. شريط الأدوات المصغر */}
//       <div className="flex justify-between items-center px-4">
//         <div className="flex items-center gap-2">
//           <LayoutGrid className="w-5 h-5 text-[#25527E]" />
//           <span className="font-black text-[#25527E] text-sm">قائمة الأطباء ({doctorsList.length})</span>
//         </div>
//         <div className="flex gap-2">
//            <button className="p-2 text-gray-400 hover:text-[#25527E] transition-all"><Search className="w-5 h-5" /></button>
//            <button className="p-2 text-gray-400 hover:text-[#25527E] transition-all"><Filter className="w-5 h-5" /></button>
//         </div>
//       </div>

//       {/* 3. شبكة بطاقات الأطباء - تصميم زجاجي أنيق */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//         {doctorsList.map((doc) => (
//           <div key={doc.id} className="group bg-white rounded-[3rem] p-8 border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-blue-900/[0.04] transition-all duration-500 relative overflow-hidden flex flex-col">
            
//             {/* أيقونة خيارات سريعة */}
//             <button className="absolute left-6 top-8 text-gray-300 hover:text-[#25527E] transition-all">
//               <MoreHorizontal className="w-6 h-6" />
//             </button>

//             {/* معلومات الطبيب */}
//             <div className="flex items-center gap-5 mb-8">
//               <div className="relative">
//                 <div className="w-20 h-20 rounded-[1.8rem] bg-gradient-to-br from-[#F8FAFF] to-[#E0EFFF] flex items-center justify-center text-[#25527E] text-2xl font-black border border-blue-50 group-hover:scale-105 transition-transform duration-500">
//                   {doc.name[0]}
//                 </div>
//                 <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 border-4 border-white rounded-full" title="متصل الآن" />
//               </div>
//               <div>
//                 <h3 className="font-[900] text-[#25527E] text-xl mb-1.5">{doc.name}</h3>
//                 <div className="flex items-center gap-2">
//                    <span className="text-[10px] font-black text-[#4A7299] bg-blue-50/50 px-3 py-1 rounded-lg border border-blue-100/50">
//                       {doc.specialty || 'استشاري عام'}
//                    </span>
//                 </div>
//               </div>
//             </div>

//             {/* إحصائيات الأداء - بطاقات مدمجة */}
//             <div className="grid grid-cols-2 gap-4 mb-8">
//               <div className="p-4 bg-[#F8FAFF] rounded-2xl border border-blue-50/50 transition-colors group-hover:bg-white group-hover:border-blue-100">
//                 <div className="flex items-center gap-2 text-[#4A7299] mb-2 opacity-70">
//                   <Users className="w-3.5 h-3.5" />
//                   <span className="text-[10px] font-black uppercase tracking-wider">المرضى</span>
//                 </div>
//                 <p className="text-2xl font-[900] text-[#25527E]">24</p>
//               </div>
//               <div className="p-4 bg-[#F8FAFF] rounded-2xl border border-blue-50/50 transition-colors group-hover:bg-white group-hover:border-blue-100">
//                 <div className="flex items-center gap-2 text-[#4A7299] mb-2 opacity-70">
//                   <CalendarCheck className="w-3.5 h-3.5" />
//                   <span className="text-[10px] font-black uppercase tracking-wider">الجلسات</span>
//                 </div>
//                 <p className="text-2xl font-[900] text-[#25527E]">142</p>
//               </div>
//             </div>

//             {/* تقييم الأداء مع شريط التقدم */}
//             <div className="space-y-4 pt-6 border-t border-gray-50 mt-auto">
//               <div className="flex justify-between items-center">
//                 <div className="flex items-center gap-1.5">
//                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
//                    <span className="text-sm font-[900] text-[#25527E]">4.9</span>
//                    <span className="text-[10px] font-black text-gray-400 mr-1">(120 تقييم)</span>
//                 </div>
//                 <div className="flex items-center gap-1 text-green-500 font-black text-[10px]">
//                    <TrendingUp className="w-3 h-3" />
//                    +12% هذا الشهر
//                 </div>
//               </div>
              
//               <div className="relative w-full h-2 bg-gray-50 rounded-full overflow-hidden border border-gray-100">
//                 <div 
//                   className="absolute top-0 right-0 h-full bg-[#25527E] rounded-full transition-all duration-1000 group-hover:bg-blue-500" 
//                   style={{ width: '90%' }} 
//                 />
//               </div>
//             </div>

//             {/* زر التفاصيل */}
//             <button className="w-full mt-8 py-4 bg-white border border-gray-100 text-[#25527E] rounded-[1.4rem] font-black text-xs hover:bg-[#25527E] hover:text-white hover:border-[#25527E] transition-all shadow-sm flex items-center justify-center gap-2 group/btn">
//               تحليل الأداء المفصل
//               <ChevronLeft className="w-4 h-4 transition-transform group-hover/btn:-translate-x-1" />
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }



// import { useEffect, useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { fetchDoctors } from '../redux/slices/staffSlice'; 
// import { 
//   Stethoscope, Users, CalendarCheck, TrendingUp, 
//   MoreHorizontal, Star, Award, Filter,
//   ChevronLeft, LayoutGrid, Search, Loader2
// } from 'lucide-react';

// export function DoctorsManagement() {
//   const dispatch = useDispatch();
//       const { list = [], loading } = useSelector((state) => state.doctors || { list: [], loading: false });
//         const [searchTerm, setSearchTerm] = useState('');

//         useEffect(() => {
//           dispatch(fetchDoctors());
//         }, [dispatch]);

//       const filteredDoctors = (list || []).filter(doc => 
//         doc.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         doc.specialization?.toLowerCase().includes(searchTerm.toLowerCase())
//       );

//   if (loading) return (
//     <div className="flex flex-col items-center justify-center h-screen gap-4">
//         <Loader2 className="w-12 h-12 animate-spin text-[#25527E]" />
//         <p className="font-black text-[#25527E] animate-pulse">جاري تحميل كادر عيادة الرواد...</p>
//     </div>
//   );

//   return (
//     <div className="p-8 space-y-10 min-h-screen  font-['Cairo'] text-right" dir="rtl">
      
//       {/* 1. Header */}
//       <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 bg-gradient-to-l from-[#F0F7FF] to-[#E0E7FF] p-10 rounded-[3.5rem] shadow-sm border border-blue-50 relative overflow-hidden">
//         <div className="relative z-10 flex items-center gap-6">
//           <div className="w-16 h-16 bg-white rounded-[1.8rem] shadow-sm flex items-center justify-center text-[#25527E] border border-blue-100">
//             <Stethoscope className="w-8 h-8" />
//           </div>
//           <div>
//             <h1 className="text-2xl font-[900] text-[#25527E] tracking-tight">إدارة الكادر الطبي والتقييم</h1>
//             <p className="text-[#4A7299] text-sm font-bold mt-1 tracking-wide">مراقبة أداء الأطباء وتوزيع الحالات والمواعيد</p>
//           </div>
//         </div>

//         <div className="relative z-10 flex items-center gap-4">
//            <div className="hidden md:flex items-center gap-3 bg-white/50 backdrop-blur-sm px-6 py-3 rounded-2xl border border-white">
//               <Award className="w-5 h-5 text-amber-500" />
//               <div className="leading-tight">
//                  <p className="text-[10px] font-black text-gray-400 uppercase">أعلى خبرة متوفرة</p>
//                  <p className="text-sm font-[900] text-[#25527E]">15 سنة خبرة</p>
//               </div>
//            </div>
//         </div>
//       </div>

//       {/* 2. شريط الأدوات */}
//       <div className="flex justify-between items-center px-4">
//         <div className="flex items-center gap-2">
//           <LayoutGrid className="w-5 h-5 text-[#25527E]" />
//           <span className="font-black text-[#25527E] text-sm">قائمة الأطباء المعتمدين ({filteredDoctors.length})</span>
//         </div>
//         <div className="flex gap-4 items-center">
//            <div className="relative group">
//               <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-[#25527E] transition-colors" />
//               <input 
//                 type="text" 
//                 placeholder="بحث عن طبيب أو تخصص..."
//                 className="pr-10 pl-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all w-64 font-bold"
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
//            </div>
//            <button className="p-2 text-gray-400 hover:text-[#25527E] transition-all"><Filter className="w-5 h-5" /></button>
//         </div>
//       </div>

//       {/* 3. شبكة بطاقات الأطباء */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//         {filteredDoctors.map((doc) => (
//           <div key={doc.id} className="group bg-white rounded-[3rem] p-8 border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-blue-900/[0.04] transition-all duration-500 relative overflow-hidden flex flex-col">
            
//             <button className="absolute left-6 top-8 text-gray-300 hover:text-[#25527E] transition-all">
//               <MoreHorizontal className="w-6 h-6" />
//             </button>

//             {/* معلومات الطبيب من الـ API */}
//             <div className="flex items-center gap-5 mb-8">
//               <div className="relative">
//                 <div className="w-20 h-20 rounded-[1.8rem] bg-gradient-to-br from-[#F8FAFF] to-[#E0EFFF] flex items-center justify-center text-[#25527E] text-2xl font-black border border-blue-50 group-hover:scale-105 transition-transform duration-500 uppercase">
//                   {doc.name ? doc.name[0] : 'D'}
//                 </div>
//                 <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 border-4 border-white rounded-full" title="نشط في النظام" />
//               </div>
//               <div>
//                 <h3 className="font-[900] text-[#25527E] text-xl mb-1.5">{doc.name}</h3>
//                 <div className="flex flex-col gap-1">
//                    <span className="text-[10px] font-black text-[#4A7299] bg-blue-50/50 px-3 py-1 rounded-lg border border-blue-100/50 inline-block w-fit">
//                       {doc.specialization || 'طبيب عام'}
//                    </span>
//                    <span className="text-[10px] font-bold text-gray-400">رخصة: {doc.license_number}</span>
//                 </div>
//               </div>
//             </div>

//             {/* إحصائيات الأداء - استخدمنا سنوات الخبرة والقسم من الـ API */}
//             <div className="grid grid-cols-2 gap-4 mb-8">
//               <div className="p-4 bg-[#F8FAFF] rounded-2xl border border-blue-50/50 transition-colors group-hover:bg-white group-hover:border-blue-100 text-center">
//                 <p className="text-[10px] font-black text-gray-400 uppercase mb-1">الخبرة</p>
//                 <p className="text-xl font-[900] text-[#25527E]">{doc.years_of_experience} سنة</p>
//               </div>
//               <div className="p-4 bg-[#F8FAFF] rounded-2xl border border-blue-50/50 transition-colors group-hover:bg-white group-hover:border-blue-100 text-center">
//                 <p className="text-[10px] font-black text-gray-400 uppercase mb-1">القسم</p>
//                 <p className="text-xl font-[900] text-[#25527E] truncate px-1" title={doc.department}>
//                   {doc.department || 'عام'}
//                 </p>
//               </div>
//             </div>

//             {/* السيرة المختصرة (Bio) */}
//             {doc.bio && (
//                 <p className="text-xs text-gray-400 font-bold mb-6 line-clamp-2 leading-relaxed">
//                     {doc.bio}
//                 </p>
//             )}

//             <div className="space-y-4 pt-6 border-t border-gray-50 mt-auto">
//               <div className="flex justify-between items-center">
//                 <div className="flex items-center gap-1.5">
//                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
//                    <span className="text-sm font-[900] text-[#25527E]">4.8</span>
//                 </div>
//                 <div className="text-gray-400 font-black text-[10px]">
//                    {doc.email}
//                 </div>
//               </div>
//             </div>

//             <button className="w-full mt-8 py-4 bg-white border border-gray-100 text-[#25527E] rounded-[1.4rem] font-black text-xs hover:bg-[#25527E] hover:text-white hover:border-[#25527E] transition-all shadow-sm flex items-center justify-center gap-2 group/btn">
//               تحليل الملف الشخصي
//               <ChevronLeft className="w-4 h-4 transition-transform group-hover/btn:-translate-x-1" />
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }


// import { useEffect, useState } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { fetchDoctors } from '../../redux/slices/staffSlice'; 
// import { 
//   Stethoscope, Search, Loader2, MoreVertical, 
//   User, Calendar, ShieldCheck, Mail, Briefcase,
//   Star, ChevronLeft, ChevronRight, Settings2
// } from 'lucide-react';

// export function DoctorsManagement() {
//   const dispatch = useDispatch();
//   const { list = [], loading } = useSelector((state) => state.doctors || { list: [], loading: false });
//   const [searchTerm, setSearchTerm] = useState('');

//   useEffect(() => {
//     dispatch(fetchDoctors());
//   }, [dispatch]);

//   const filteredDoctors = (list || []).filter(doc => 
//     doc.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     doc.specialization?.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   if (loading) return (
//     <div className="flex flex-col items-center justify-center h-screen gap-4">
//         <Loader2 className="w-12 h-12 animate-spin text-[#25527E]" />
//         <p className="font-black text-[#25527E] animate-pulse">جاري تحميل كادر عيادة الرواد...</p>
//     </div>
//   );

//   return (
//     <div className="p-8 space-y-6 min-h-screen font-['Cairo'] text-right bg-[#F8FAFC]" dir="rtl">
      
//       {/* 1. الهيدر العلوي (Header) بنفس ستايل الصورة المرفقة */}
//       <div className="bg-white p-8 rounded-[1.5rem] shadow-sm border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
//         <div className="flex items-center gap-5">
//           <div className="w-14 h-14 bg-[#25527E] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-[#25527E]/20">
//             <Stethoscope className="w-7 h-7" />
//           </div>
//           <div>
//             <h1 className="text-2xl font-[900] text-[#25527E]">إدارة الكادر الطبي</h1>
//             <p className="text-gray-400 font-bold text-sm">لديك {filteredDoctors.length} طبيب مسجل حالياً</p>
//           </div>
//         </div>

//         <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
//           {/* حقل البحث مدمج في الهيدر كما طلبت */}
//           <div className="relative group w-full sm:w-80">
//             <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#25527E] transition-colors" />
//             <input 
//               type="text" 
//               placeholder="ابحث عن طبيب، تخصص، أو قسم..."
//               className="w-full pr-12 pl-4 py-4 bg-[#F8FAFC] border-none rounded-2xl text-sm focus:ring-2 focus:ring-[#25527E]/10 transition-all font-bold text-[#25527E]"
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//           </div>
         
//         </div>
//       </div>

//       {/* 2. الجدول (List View) المستوحى من صورة المواعيد */}
//       <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full text-right border-collapse">
//             <thead>
//               <tr className="border-b border-gray-50 bg-[#F8FAFC]/50 text-[#4A7299]">
//                 <th className="p-6 font-black text-xs uppercase">الطبيب</th>
//                 <th className="p-6 font-black text-xs uppercase">التخصص والقسم</th>
//                 <th className="p-6 font-black text-xs uppercase text-center">الخبرة</th>
//                 <th className="p-6 font-black text-xs uppercase">الترخيص</th>
//                 <th className="p-6 font-black text-xs uppercase">الحالة</th>
//                 <th className="p-6 font-black text-xs uppercase text-center">الإجراء</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-gray-50">
//               {filteredDoctors.map((doc) => (
//                 <tr key={doc.id} className="hover:bg-blue-50/30 transition-colors group">
//                   {/* الطبيب */}
//                   <td className="p-6">
//                     <div className="flex items-center gap-4">
//                       <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#F8FAFF] to-[#E0EFFF] flex items-center justify-center text-[#25527E] font-black border border-blue-50 text-lg">
//                         {doc.name ? doc.name[0] : 'D'}
//                       </div>
//                       <div className="flex flex-col">
//                         <span className="font-[900] text-[#25527E] text-base">د. {doc.name}</span>
//                         <span className="text-[11px] text-gray-400 font-bold flex items-center gap-1">
//                           <Mail className="w-3 h-3" /> {doc.email}
//                         </span>
//                       </div>
//                     </div>
//                   </td>

//                   {/* التخصص والقسم */}
//                   <td className="p-6">
//                     <div className="flex flex-col gap-1">
//                       <span className="font-black text-[#25527E] text-sm">{doc.specialization || 'طبيب عام'}</span>
//                       <span className="text-[11px] text-blue-500 font-black bg-blue-50 px-2 py-0.5 rounded-md w-fit">
//                          قسم: {doc.department || 'العيادات الخارجية'}
//                       </span>
//                     </div>
//                   </td>

//                   {/* الخبرة */}
//                   <td className="p-6">
//                     <div className="flex flex-col items-center">
//                       <span className="font-black text-[#25527E] text-base">{doc.years_of_experience}</span>
//                       <span className="text-[10px] text-gray-400 font-black">سنوات خبرة</span>
//                     </div>
//                   </td>

//                   {/* الترخيص */}
//                   <td className="p-6">
//                     <div className="flex items-center gap-2 text-[#4A7299]">
//                       <ShieldCheck className="w-4 h-4 text-green-500" />
//                       <span className="font-bold text-sm">#{doc.license_number}</span>
//                     </div>
//                   </td>

//                   {/* الحالة */}
//                   <td className="p-6">
//                     <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-green-50 text-green-600 text-[11px] font-[900] border border-green-100">
//                       <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
//                       متاح حالياً
//                     </span>
//                   </td>

//                   {/* الإجراءات */}
//                   <td className="p-6">
//                     <div className="flex items-center justify-center gap-2">
//                       <button className="p-3 bg-gray-50 text-[#25527E] rounded-xl hover:bg-[#25527E] hover:text-white transition-all border border-gray-100 shadow-sm" title="تحليل الملف">
//                         <ChevronLeft className="w-5 h-5" />
//                       </button>
//                       <button className="p-3 bg-white text-gray-400 rounded-xl hover:bg-gray-100 transition-all border border-gray-50">
//                         <MoreVertical className="w-5 h-5" />
//                       </button>
//                     </div>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {/* الترقيم (Pagination) - بنفس ستايل الصورة */}
//         <div className="p-6 bg-[#F8FAFC]/50 flex justify-between items-center border-t border-gray-50">
//           <p className="text-xs font-black text-gray-400">عرض {filteredDoctors.length} نتيجة</p>
//           <div className="flex items-center gap-2">
//             <button className="p-2 bg-white border border-gray-100 rounded-lg text-gray-400 hover:text-[#25527E] transition-all cursor-not-allowed">
//               <ChevronRight className="w-4 h-4" />
//             </button>
//             <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#25527E] text-white text-xs font-black shadow-md shadow-[#25527E]/20">1</button>
//             <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-white border border-gray-100 text-[#25527E] text-xs font-black hover:bg-blue-50 transition-all">2</button>
//             <button className="p-2 bg-white border border-gray-100 rounded-lg text-gray-400 hover:text-[#25527E] transition-all">
//               <ChevronLeft className="w-4 h-4" />
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }



import { Loader2 } from 'lucide-react';
import { useDoctorsManager } from '../../hooks/SuperDoctor/useDoctorsManager';
import { DoctorsHeader } from '../../components/DoctorMangement/DoctorsHeader';
import { DoctorsTable } from '../../components/DoctorMangement/DoctorsTable';

export function DoctorsManagement() {
  const { state, actions } = useDoctorsManager();
  const { filteredDoctors, loading } = state;
  const { setSearchTerm } = actions;
  if (loading) return (
    <div className="flex flex-col items-center justify-center h-screen gap-4 bg-[#F8FAFC]">
      <Loader2 className="w-12 h-12 animate-spin text-[#25527E]" />
      <p className="font-black text-[#25527E] animate-pulse">جاري تحميل كادر عيادة الرواد...</p>
    </div>
  );

  return (
    <div className="p-8 space-y-6 min-h-screen font-['Cairo'] text-right bg-[#F8FAFC]" dir="rtl">
     <DoctorsHeader 
        count={filteredDoctors.length} 
        setSearchTerm={setSearchTerm} 
      />
      <DoctorsTable doctors={filteredDoctors} />
    </div>
  );
}