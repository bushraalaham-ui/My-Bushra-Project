// import { Bell, Search, ChevronDown } from 'lucide-react';
// import { getStoredUser } from '../shared/utils/authStorage';

// const getRoleDisplay = (role) => {
//     switch (role) {
//       case 'super_doctor': return 'المدير العام للمركز';
//       case 'secretary': return 'إدارة قسم الاستقبال';
//       case 'doctor': return 'الطبيب المختص';
//       default: return 'طاقم العيادة الطبي';
//     }
//   };
// export function MedicalTopBar() {
// const user = getStoredUser();
// const displayName =
//   user?.role === 'doctor' || user?.role === 'super_doctor'
//     ? `د. ${user?.name || 'مستخدم'}`
//     : user?.name || 'مستخدم';
//   return (
//     <div className="h-20 bg-white flex items-center justify-between px-10 z-30 font-['Cairo']">
      
//       <div className="flex flex-col min-w-[220px]">
//         <span className="text-[16px] font-[900] text-[#25527E] tracking-tight">
//           {new Date().toLocaleDateString('ar-SA', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
//         </span>
//         <div className="flex items-center gap-2 mt-1">
//            <div className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.4)] animate-pulse"></div>
//            <span className="text-[13px] font-bold text-gray-400 uppercase tracking-wide">النظام متصل الآن</span>
//         </div>
//       </div>

//       <div className="flex-1 max-w-lg px-8">
//         <div className="relative group">
//           <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-[#25527E] transition-colors" />
//           <input 
//             type="text" 
//             placeholder="البحث السريع عن الملفات الطبية,مريض , موعد..." 
//             className="w-full bg-gray-50/60 border border-gray-100/50 focus:bg-white focus:border-[#25527E]/20 rounded-[20px] py-3.5 pr-12 pl-5 text-sm outline-none shadow-sm focus:ring-4 focus:ring-[#25527E]/5 transition-all font-bold text-gray-700"
//           />
//         </div>
//       </div>

//         <div className="flex items-center gap-8">
//             <button className="relative p-3 text-gray-400 hover:text-[#25527E] hover:bg-gray-50 rounded-2xl transition-all group">
//             <Bell size={26} className="group-hover:rotate-12 transition-transform" />
//             <span className="absolute top-3.5 left-3.5 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full"></span>
//            </button>

//             <div className="flex items-center gap-4 group cursor-pointer border-r border-gray-100 pr-6">
            
//             <div className="flex flex-col items-end text-right leading-tight">
//               <div className="flex items-center gap-2">
//                 <ChevronDown size={14} className="text-gray-300 group-hover:text-[#25527E] transition-colors order-2" />
//                 <span className="text-[18px] font-[900] text-[#25527E] order-1">
//                   {displayName}
//                 </span>
//               </div>
//               <span className="text-[11px] font-bold text-[#4A7299] opacity-70 mt-1 bg-[#F0F7FF] px-2 py-0.5 rounded-md">
//                 {getRoleDisplay(user?.role)}
//               </span>
//             </div>

//             <div className="relative">
//               <div className="w-14 h-14 rounded-full p-[3px] bg-gradient-to-br from-gray-100 to-gray-200 group-hover:from-[#25527E] group-hover:to-[#4A7299] transition-all duration-500">
//                 <div className="w-full h-full bg-white rounded-full overflow-hidden border-2 border-white">
//                   <img 
//                     src={user?.avatar || "/logo.png"} 
//                     alt="Profile" 
//                     className="w-full h-full object-cover scale-110 group-hover:scale-125 transition-transform duration-500"
//                   />
//                 </div>
//               </div>
//               <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-[3px] border-white rounded-full shadow-sm"></div>
//             </div>

//             </div>
//        </div>
//     </div>
//   );
// }


import { Bell, Search } from 'lucide-react';
import { UserProfileDropdown } from './UserProfileDropdown';

export function MedicalTopBar() {
  return (
    <div className="h-20 bg-white flex items-center justify-between px-10 z-30 font-['Cairo'] relative shadow-sm">
      
      {/* القسم الأيمن: التاريخ والحالة */}
      <div className="flex flex-col min-w-[220px]">
        <span className="text-[16px] font-[900] text-[#25527E] tracking-tight">
          {new Date().toLocaleDateString('ar-SA', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
        </span>
        <div className="flex items-center gap-2 mt-1">
           <div className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.4)] animate-pulse"></div>
           <span className="text-[13px] font-bold text-gray-400 uppercase tracking-wide">النظام متصل الآن</span>
        </div>
      </div>

      {/* القسم الأوسط: البحث */}
      <div className="flex-1 max-w-lg px-8">
        <div className="relative group text-right">
          <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-[#25527E] transition-colors" />
          <input 
            type="text" 
            placeholder="البحث السريع عن الملفات الطبية..." 
            className="w-full bg-gray-50/60 border border-gray-100/50 focus:bg-white focus:border-[#25527E]/20 rounded-[20px] py-3.5 pr-12 pl-5 text-sm outline-none shadow-sm focus:ring-4 focus:ring-[#25527E]/5 transition-all font-bold text-gray-700 text-right"
          />
        </div>
      </div>

      {/* القسم الأيسر: الإشعارات والبروفايل */}
      <div className="flex items-center gap-8">
          <button className="relative p-3 text-gray-400 hover:text-[#25527E] hover:bg-gray-50 rounded-2xl transition-all group">
            <Bell size={26} className="group-hover:rotate-12 transition-transform" />
            <span className="absolute top-3.5 left-3.5 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full shadow-sm"></span>
          </button>

          {/* استدعاء المكون المستقل */}
          <UserProfileDropdown />
      </div>
    </div>
  );
}