// import { Outlet, useNavigate } from 'react-router-dom';
// import { MedicalSidebar } from './MedicalSidebar';
// import { MedicalTopBar } from './MedicalTopBar';

// export function MedicalLayout() {
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//         localStorage.removeItem('user');

//         navigate('/login');
//   };
// return (
//     // تم تغيير bg-gray-50 إلى bg-white
//     // أضفنا font-['Cairo'] لضمان مظهر الخط العربي الاحترافي لمركز الرواد
//     <div className="flex h-screen bg-white font-['Cairo']" dir="rtl">
      
//       {/* القائمة الجانبية - يفضل إضافة border-l لتمييزها عن الخلفية البيضاء */}
//       <div className="border-l border-gray-100 shadow-sm">
//         <MedicalSidebar onLogout={handleLogout} />
//       </div>

//       <div className="flex-1 flex flex-col overflow-hidden">
//         {/* البار العلوي - يفضل إضافة shadow خفيف ليظهر فوق الخلفية البيضاء */}
//         <div className="z-10 shadow-sm border-b border-gray-50">
//           <MedicalTopBar />
//         </div>

//         <main className="flex-1 overflow-y-auto bg-white p-2">
//           {/* Outlet هو المكان الذي تظهر فيه صفحاتك (المرضى، الإحصائيات، إلخ) */}
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   );
// }



import { Outlet, useNavigate } from 'react-router-dom';
import { MedicalSidebar } from './MedicalSidebar';
import { MedicalTopBar } from './MedicalTopBar';
// export function MedicalLayout() {
//   const navigate = useNavigate();


//   return (
//     <div className="flex h-screen bg-white font-['Cairo']" dir="rtl">
//       <div className="z-20">
//         <MedicalSidebar  />
//       </div>

//       <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
//         <MedicalTopBar />

//         <main className="flex-1 overflow-y-auto p-6 rounded-tr-[35px] shadow-inner">
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   );
// }
export function MedicalLayout() {
  return (
    <div className="h-screen bg-blue-50 font-['Cairo']" dir="rtl">
      <div className="flex h-full rounded-[15px] bg-white shadow-[0_10px_30px_rgba(0,0,0,0.05)] overflow-hidden">
        <MedicalSidebar />

        <div className="flex-1 flex flex-col min-w-0">
          <MedicalTopBar />

          <main className="flex-1 overflow-y-auto p-6 bg-[#F8FAFC] rounded-tr-[30px]">
            <Outlet />
          </main>

        </div>
      </div>
    </div>
  );
}