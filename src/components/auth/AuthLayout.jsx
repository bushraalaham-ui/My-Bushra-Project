// import React from 'react';

// export const AuthLayout = ({ children, sidebarContent }) => {
//   return (
//     <div className="min-h-screen w-full flex items-center justify-center bg-white p-4 font-['Cairo'] relative overflow-hidden" dir="rtl">
//       {/* الخلفية الموحدة لجميع صفحات النظام */}
//       <div className="absolute inset-0 z-0">
//         <img src="/background.png" alt="DNA Background" className="w-full h-full object-cover opacity-[0.12] pointer-events-none" />
//         <div className="absolute inset-0 bg-gradient-to-tr from-white/40 via-transparent to-white/40"></div>
//       </div>

//       <div className="bg-white/95 backdrop-blur-sm w-full max-w-4xl min-h-[600px] rounded-[40px] overflow-hidden flex flex-col md:flex-row shadow-[0_20px_60px_rgba(0,0,0,0.12)] border border-white/50 relative z-10">
//         {/* القسم الأيمن (الثابت في التصميم) */}
//         <div className="md:w-[42%] bg-[#DDEBFA] p-8 flex flex-col items-center justify-center text-center relative border-l border-[#25527E]/5">
//           {sidebarContent}
//         </div>

//         {/* القسم الأيسر (محتوى الفورم) */}
//         <div className="md:w-[58%] p-8 md:p-14 flex flex-col justify-center bg-white">
//           <div className="max-w-sm mx-auto w-full">
//             {children}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// بعد التعديل 
import React from 'react';
export const AuthLayout = ({ children, sidebarContent }) => {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-white p-4 font-['Cairo'] relative overflow-hidden" dir="rtl">
      
      {/* الخلفية - زيادة الـ opacity لتتفاعل مع الزجاج بشكل أوضح */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/back.png" 
          alt="DNA Background" 
          className="w-full h-full object-cover opacity-[0.45] pointer-events-none" 
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0b4e85]/15 to-transparent"></div>
      </div>
        {/* الحاوية الزجاجية الرئيسية - تعديل الحواف والشفافية */}
        <div className="
          w-full max-w-4xl min-h-[600px] 
          rounded-[40px] overflow-hidden 
          flex flex-col md:flex-row 
          relative z-10
          /* التعديل: شفافية فائقة وتغبيش قوي جداً */
          bg-white/10 
          backdrop-blur-[20px] 
          /* حدود بيضاء رفيعة جداً لتعريف الحواف كما في الصورة */
          border border-white/40
          shadow-[0_20px_50px_rgba(0,0,0,0.1)]
        ">
  {/* القسم الأيمن (السايدبار) - إزالة اللون الأزرق الصلب وجعله شفافاً */}
  <div className="md:w-[42%] bg-white/5 backdrop-blur-md p-8 flex flex-col items-center justify-center text-center relative border-l border-white/20">
    {sidebarContent}
  </div>

  {/* القسم الأيسر (منطقة الفورم) - شفافية كاملة */}
  <div className="md:w-[58%] p-8 md:p-14 flex flex-col justify-center bg-transparent">
    <div className="max-w-sm mx-auto w-full">
      {children}
    </div>
  </div>
</div>
    </div>
  );
};