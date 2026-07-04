


// import React from 'react';
// import { Link } from 'react-router-dom';
// import { 
//   Mail, 
//   Lock, 
//   RotateCw, 
//   Loader2, 
//   Eye, 
//   UserPlus, 
//   EyeOff, 
//   ArrowRight, 
//   ChevronLeft 
// } from 'lucide-react';
// import { useAuth } from '../../hooks/useAuth/index';
// import { STEPS } from '../../shared/constants/authSteps';

// export function MedicalLogin() {
//   // استخدام الهوك الشامل
//   const {
//     step,
//     setStep,
//     email,
//     setEmail,
//     password,
//     setPassword,
//     otp,
//     inputRefs,
//     timer,
//     canResend,
//     resending,

//     handleLoginSubmit,
//     handleOtpChange,
//     handleOtpKeyDown,
//     handleFinalSubmit,
//     handleResendCode,

//     showPassword,
//     setShowPassword,

//     loginLoading,
//     otpLoading
//   } = useAuth();

//   // الحصول على FCM token من الـ sessionStorage كما هو متبع في مشروعكم
//   const fcmToken = sessionStorage.getItem("guest_fcm_token");

//   return (
//     <div className="min-h-screen w-full flex items-center justify-center bg-white p-4 font-['Cairo'] relative overflow-hidden" dir="rtl">
//       {/* الخلفية - بدون تغيير */}
//       <div className="absolute inset-0 z-0">
//         <img 
//           src="/background.png" 
//           alt="DNA Background"
//           className="w-full h-full object-cover opacity-[0.12] pointer-events-none" 
//         />
//         <div className="absolute inset-0 bg-gradient-to-tr from-white/40 via-transparent to-white/40"></div>
//       </div>

//       <div className="bg-white/95 backdrop-blur-sm w-full max-w-4xl min-h-[600px] rounded-[40px] overflow-hidden flex flex-col md:flex-row shadow-[0_20px_60px_rgba(0,0,0,0.12)] border border-white/50 relative z-10">
        
//         {/* القسم الجانبي الأيمن (الشعار) - بدون تغيير */}
//         <div className="md:w-[42%] bg-[#DDEBFA] p-8 flex flex-col items-center justify-center text-center relative border-l border-[#25527E]/5">
//           <div className="relative z-10 flex flex-col items-center w-full">
//             <div className="bg-white p-1 rounded-full inline-block mb-4 shadow-lg border border-[#25527E]/10">
//               <div className="rounded-full overflow-hidden bg-white flex items-center justify-center w-36 h-36">
//                 <img src="/logo.jpg" alt="Pioneers Clinic" className="w-[85%] h-[85%] object-contain" />
//               </div>
//             </div>
//             <h1 className="text-[#25527E] text-2xl font-[800] mb-1">عيادة الرواد الاستشارية</h1>
//             <h2 className="text-[#25527E] text-lg font-bold">Pioneers Clinic</h2>
//             <p className="mt-0.5 opacity-75 uppercase tracking-widest font-bold text-[12px]">Visionary Medical Approach</p>
//             <div className="w-16 h-[2.5px] bg-[#25527E]/20 mt-6 rounded-full"></div>
//           </div>
//         </div>

//         {/* قسم المدخلات (اليسار) */}
//         <div className="md:w-[58%] p-8 md:p-14 flex flex-col justify-center bg-white">
//           <div className="max-w-sm mx-auto w-full">
            
//             <h2 className="text-3xl font-[800] text-[#25527E] mb-10 text-center">
//               {step === STEPS.LOGIN ? 'تسجيل الدخول' : 'رمز التحقق (OTP)'}
//             </h2>

//             {step === STEPS.LOGIN ? (
//               /* نموذج تسجيل الدخول */
//               <form 
//                 onSubmit={(e) => handleLoginSubmit(e, { email, password, fcmToken })} 
//                 className="space-y-6"
//               >
//                 <div className="space-y-4">
//                   <div className="relative group">
//                     <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#25527E] z-10" />
//                     <input
//                       type="email"
//                       value={email}
//                       onChange={(e) => setEmail(e.target.value)}
//                       placeholder="البريد الإلكتروني"
//                       className="w-full pr-12 pl-4 py-4 bg-gray-50/50 border border-gray-100 rounded-2xl focus:border-[#25527E] outline-none text-right font-[500] shadow-sm"
//                       required
//                     />
//                   </div>

//                   <div className="relative group">
//                     <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#25527E] z-10" />
//                     <input
//                       type={showPassword ? "text" : "password"}
//                       value={password}
//                       onChange={(e) => setPassword(e.target.value)}
//                       placeholder="كلمة المرور"
//                       className="w-full pr-12 pl-12 py-4 bg-gray-50/50 border border-gray-100 rounded-2xl focus:border-[#25527E] outline-none text-right font-[500] shadow-sm transition-all"
//                       required
//                     />
//                     <button
//                       type="button"
//                       onClick={() => setShowPassword(!showPassword)}
//                       className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#25527E] transition-colors z-20 focus:outline-none"
//                     >
//                       {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
//                     </button>
//                   </div>

//                   <div className="flex justify-end pr-2">
//                     <Link to="/forgot-password" size="sm" className="text-xs font-bold text-[#25527E] hover:text-[#1d6ea9] transition-colors">
//                       نسيت كلمة المرور؟
//                     </Link>
//                   </div>
//                 </div>

//                 <button 
//                   type="submit" 
//                   disabled={loginLoading}
//                   className="w-full bg-[#25527E] text-white font-bold py-4 rounded-2xl shadow-xl flex items-center justify-center gap-3 transition-all group disabled:opacity-70"
//                 >
//                   {loginLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
//                     <>
//                       <span>متابعة</span>
//                       <ArrowRight className="w-5 h-5 transition-transform rotate-180 group-hover:translate-x-[-5px]" />
//                     </>
//                   )}
//                 </button>

//                 <div className="flex items-center justify-center gap-2 mt-4">
//                   <span className="text-gray-400 text-sm font-bold">ليس لديك حساب؟</span>
//                   <Link to="/register" className="inline-flex items-center gap-1.5 text-[#25527E] text-sm font-[800] hover:text-[#1d6ea9] transition-colors group/link">
//                     <UserPlus className="w-4 h-4" />
//                     <span className="border-b border-transparent hover:border-[#25527E]">إنشاء حساب جديد</span>
//                   </Link>
//                 </div>
//               </form>
//             ) : (
//               /* نموذج الـ OTP */
//               <form 
//                 onSubmit={(e) => { e.preventDefault(); handleFinalSubmit(); }} 
//                 className="space-y-8 animate-in fade-in zoom-in-95 duration-300"
//               >
//                 <div className="text-center space-y-4">
//                   <div className="space-y-1">
//                     <p className="text-sm text-gray-500 font-bold">أدخل رمز التحقق</p>
//                     <p className="text-xs text-gray-400">تم إرسال رمز مكون من 6 أرقام إلى بريدك الإلكتروني</p>
//                   </div>
                  
//                   <div className="grid grid-cols-6 gap-2 mt-6 mx-auto w-fit" dir="ltr">
//                     {otp.map((digit, index) => (
//                       <input 
//                         key={index}
//                         type="text"
//                         maxLength={1}
//                         value={digit}
//                         ref={(el) => (inputRefs.current[index] = el)}
//                         onChange={(e) => handleOtpChange(e.target.value, index)}
//                         onKeyDown={(e) => handleOtpKeyDown(e, index)}
//                         className="w-10 h-12 md:w-12 md:h-14 border-2 text-center border-gray-200 rounded-xl text-2xl font-black text-[#25527E] focus:border-[#25527E] focus:ring-4 focus:ring-[#25527E]/5 outline-none transition-all bg-gray-50/50"
//                       />
//                     ))}
//                   </div>

//                   <div className="mt-6">
//                     {canResend ? (
//                       <button
//                         type="button"
//                         onClick={handleResendCode}
//                         disabled={resending}
//                         className="text-sm font-bold text-[#25527E] hover:text-[#1a3a5a] flex items-center justify-center mx-auto gap-2 transition-all group"
//                       >
//                         {resending ? (
//                           <Loader2 className="w-4 h-4 animate-spin" />
//                         ) : (
//                           <RotateCw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
//                         )}
//                         <span>لم يصلك الرمز؟ إعادة الإرسال</span>
//                       </button>
//                     ) : (
//                       <div className="flex items-center justify-center gap-2">
//                         <div className="flex items-center gap-1.5 text-xs text-gray-400 font-bold bg-gray-100/50 px-3 py-1.5 rounded-full">
//                           <span>إعادة الإرسال خلال</span>
//                           <span className="text-[#25527E] font-black w-5">{timer}ث</span>
//                         </div>
//                       </div>
//                     )}
//                   </div>
//                 </div>

//                 <div className="space-y-4">
//                   <button 
//                     type="submit" 
//                     disabled={otpLoading || otp.some(d => d === '')}
//                     className="w-full bg-[#25527E] hover:bg-[#1a3a5a] text-white font-bold py-4 rounded-2xl shadow-xl shadow-[#25527E]/20 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
//                   >
//                     {otpLoading ? (
//                       <Loader2 className="w-5 h-5 animate-spin" />
//                     ) : (
//                       <>
//                         <span>تأكيد الرمز والدخول</span>
//                         <ArrowRight className="w-5 h-5 rotate-180" />
//                       </>
//                     )}
//                   </button>
                  
//                   <button 
//                     type="button" 
//                     onClick={() => setStep(STEPS.LOGIN)} 
//                     className="w-full text-gray-400 text-sm font-bold hover:text-[#25527E] flex items-center justify-center gap-2 transition-colors"
//                   >
//                     <ChevronLeft className="w-4 h-4" />
//                     رجوع لتعديل البيانات
//                   </button>
//                 </div>
//               </form>
//             )}

//             <div className="mt-16 text-center">
//               <p className="text-[10px] text-gray-400 font-[800] uppercase tracking-widest">جميع الحقوق محفوظة عيادة الرواد الاستشارية 2026</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, RotateCw, Eye, EyeOff, ArrowRight, ChevronLeft, UserPlus ,MoveRight} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth/index';
import { STEPS } from '../../shared/constants/authSteps';
import { AuthLayout } from '../../components/auth/AuthLayout';
import { AuthInput } from '../../components/auth/AuthInput';
import { AuthButton } from '../../components/auth/AuthButton';
import { AuthCard } from '../../components/auth/AuthCard';
import { OtpInput } from '../../components/auth/OtpInput';
import { PasswordField } from '../../components/auth/PasswordField';
import { AuthSidebar } from '../../components/auth/AuthSidebar';
export function MedicalLogin_Otp() {
  const {
    step, setStep, email, setEmail, password, setPassword,
    otp,setOtp, inputRefs, timer, canResend, resending,
    handleLoginSubmit, handleOtpChange, handleOtpKeyDown,
    handleFinalSubmit, handleResendCode,
    showPassword, setShowPassword,
    loginLoading, otpLoading
  } = useAuth();
 const fcmToken = sessionStorage.getItem("guest_fcm_token");

  return (
    <AuthLayout sidebarContent={<AuthSidebar variant="default" />} >
      <AuthCard 
        title={step === STEPS.LOGIN ? 'تسجيل الدخول' : 'رمز التحقق (OTP)'}
        footer={
          step === STEPS.LOGIN ? (
            <div className="flex items-center justify-center gap-2 mt-4">
              <span className="text-gray-400 text-sm font-bold">ليس لديك حساب؟</span>
              <Link to="/register" className="inline-flex items-center gap-1.5 text-[#25527E] text-sm font-[800] hover:text-[#1d6ea9] transition-colors">
                <UserPlus className="w-4 h-4" />
                <span className="border-b border-transparent hover:border-[#25527E]">إنشاء حساب جديد</span>
              </Link>
            </div>
          ) : null
        }
      >
        {step === STEPS.LOGIN ? (
          <form onSubmit={(e) => handleLoginSubmit(e, { email, password, fcmToken })} className="space-y-6">
            <div className="space-y-4">
              <AuthInput 
                icon={Mail}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="البريد الإلكتروني"
                required
                
                
                />

              <PasswordField
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                showPassword={showPassword}
                setShowPassword={setShowPassword}
                placeholder="كلمة المرور"
                disabled={loginLoading}
              />
              <div className="flex justify-end pr-2">
                <Link to="/forgot-password" size="sm" className="text-xs font-bold text-[#25527E] hover:text-[#1d6ea9]">
                  نسيت كلمة المرور؟
                </Link>
              </div>
            </div>

            <AuthButton type="submit" loading={loginLoading} icon={MoveRight}>
              متابعة
            </AuthButton>
          </form>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); handleFinalSubmit(); }} className="space-y-8">
            <div className="text-center space-y-4">
              <div className="space-y-1">
                <p className="text-sm text-gray-500 font-bold">أدخل رمز التحقق</p>
                <p className="text-xs text-gray-400">تم إرسال رمز مكون من 6 أرقام إلى بريدك الإلكتروني</p>
              </div>
              
              <OtpInput
                  otp={otp}
                  setOtp={setOtp}
                  inputRefs={inputRefs}
                  onChange={handleOtpChange}
                  onKeyDown={handleOtpKeyDown}
                />

              <div className="mt-6">
                {canResend ? (
                  <button
                    type="button"
                    onClick={handleResendCode}
                    disabled={resending}
                    className="text-sm font-bold text-[#25527E] hover:text-[#1a3a5a] flex items-center justify-center mx-auto gap-2 transition-all group"
                  >
                    <RotateCw className={`w-4 h-4 ${resending ? 'animate-spin' : 'group-hover:rotate-180'}`} />
                    <span>إعادة إرسال الرمز</span>
                  </button>
                ) : (
                  <div className="text-xs text-gray-400 font-bold bg-gray-100/50 px-3 py-1.5 rounded-full inline-block">
                    إعادة الإرسال خلال <span className="text-[#25527E] font-black">{timer}ث</span>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-4">
              <AuthButton type="submit" loading={otpLoading} icon={MoveRight} disabled={otp.some(d => d === '')}>
                تأكيد الرمز والدخول
              </AuthButton>
              
              <button 
                type="button" 
                onClick={() => setStep(STEPS.LOGIN)} 
                className="w-full text-gray-400 text-sm font-bold hover:text-[#25527E] flex items-center justify-center gap-2"
              >
                <ChevronLeft className="w-4 h-4" />
                رجوع لتعديل البيانات
              </button>
            </div>
          </form>
        )}
      </AuthCard>
      
      <div className="mt-16 text-center">
        <p className="text-[10px] text-gray-400 font-[800] uppercase tracking-widest">جميع الحقوق محفوظة عيادة الرواد الاستشارية 2026</p>
      </div>
    </AuthLayout>
  );
}