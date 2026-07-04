import React from 'react';
import { ShieldCheck } from 'lucide-react';

export function AuthSidebar({ 
  variant = "default", // التبديل بين "default" أو "security" أو "steps"
  steps = [], 
  currentStep = 1,
  description = "" 
}) {
  
  // 1. التصميم الافتراضي (يستخدم في صفحة MedicalLogin)
  if (variant === "default") {
    return (
      <div className="relative z-10 flex flex-col items-center w-full">
        {/* <div className="bg-white p-1 rounded-full inline-block mb-4 shadow-lg border border-[#25527E]/10">
          <div className="rounded-full overflow-hidden bg-white flex items-center justify-center w-40 h-40">
            <img src="/logo.jpg" alt="Pioneers Clinic" className="w-[85%] h-[85%] object-contain" />
          </div>
        </div> */}
<div className="bg-white/60 backdrop-blur-md p-1 rounded-full inline-block mb-4 shadow-lg border border-white/40">
  <div className="rounded-full overflow-hidden bg-white/80 flex items-center justify-center w-40 h-40">
    <img src="/logo.jpg" alt="Pioneers Clinic" className="w-[85%] h-[85%] object-contain" />
  </div>
</div>
        <h1 className="text-[#25527E] text-2xl font-[800] mb-1">عيادة الرواد الاستشارية</h1>
        <h2 className="text-[#25527E] text-lg font-bold">Pioneers Clinic</h2>
        <p className="mt-0.5 opacity-75 uppercase tracking-widest font-bold text-[12px]">Visionary Medical Approach</p>
        <div className="w-16 h-[2.5px] bg-[#25527E]/20 mt-6 rounded-full"></div>
      </div>
    );
  }

  // 2. تصميم أمان الحساب (يستخدم في صفحة ForgotPassword)
  if (variant === "security") {
    return (
      <div className="flex flex-col items-center text-center">
        <div className="bg-white p-5 rounded-full shadow-lg mb-6 border border-[#25527E]/10">
          <ShieldCheck className="w-14 h-14 text-[#25527E]" />
        </div>
        <h2 className="text-[#25527E] text-2xl font-[800] mb-2">أمان الحساب</h2>
        <p className="text-[#25527E] text-sm font-bold opacity-70 leading-relaxed px-4">
          {description}
        </p>
        <div className="w-12 h-[2px] bg-[#25527E]/20 mt-8 rounded-full"></div>
      </div>
    );
  }

  // 3. تصميم خطوات الانضمام (يستخدم في صفحة UserJoinRequest)
  if (variant === "steps") {
    return (
      <div className="relative z-10 flex flex-col items-center w-full text-center">
        {/* قبل التعديل */}
        {/* <div className="bg-white p-1 rounded-full inline-block mb-4 shadow-lg border border-[#25527E]/10">
          <div className="rounded-full overflow-hidden bg-white flex items-center justify-center w-40 h-40">
            <img src="/logo.jpg" alt="Pioneers Clinic" className="w-[85%] h-[85%] object-contain" />
          </div>
        </div> */}
        {/* بعد التعديل */}
        <div className="bg-white/60 backdrop-blur-md p-1 rounded-full inline-block mb-4 shadow-lg border border-white/40">
          <div className="rounded-full overflow-hidden bg-white/80 flex items-center justify-center w-40 h-40">
            <img src="/logo.jpg" alt="Pioneers Clinic" className="w-[85%] h-[85%] object-contain" />
          </div>
        </div>
        <h1 className="text-[#25527E] text-xl font-[800] mb-1">عيادة الرواد الاستشارية</h1>
        <p className="opacity-75 uppercase tracking-widest font-bold text-[10px]">Visionary Medical Approach</p>
        
        <div className="mt-12 w-full px-6">
          <p className="text-[#25527E] font-bold text-sm mb-6">انضم لنخبة الأطباء والإداريين في صرحنا الطبي المتميز</p>
          <div className="flex justify-center gap-3">
            {steps.map(s => (
              <div 
                key={s.id} 
                className={`h-2 rounded-full transition-all duration-500 ${s.id === currentStep ? 'bg-[#25527E] w-8' : 'bg-[#25527E]/20 w-2'}`}
              ></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return null;
}