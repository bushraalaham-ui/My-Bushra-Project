
// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { Mail, ArrowLeft, ArrowRight, ShieldCheck, Key, Hash, CheckCircle2, Loader2, Lock } from 'lucide-react';
// import { useAuth } from '../../hooks/useAuth/index'; // استيراد الهوك الشامل
// import { STEPS } from '../../shared/constants/authSteps';

// export function ForgotPassword() {
//   const {
//     step, setStep,
//     email, setEmail,
//     otp, setOtp, 
//     handleForgotPassword, forgotLoading,
//     handleResetPassword, resetLoading
//   } = useAuth();

//   const [newPassword, setNewPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");

//   const inputClass = "w-full pr-12 pl-4 py-4 bg-gray-50/50 border border-gray-100 rounded-2xl focus:border-[#25527E] outline-none text-right font-[500] shadow-sm transition-all placeholder:text-gray-400 disabled:opacity-50";

//   return (
//     <div className="min-h-screen w-full flex items-center justify-center bg-white p-4 font-['Cairo'] relative overflow-hidden" dir="rtl">
//       {/* الخلفية */}
//       <div className="absolute inset-0 z-0">
//         <img src="/background.png" alt="DNA" className="w-full h-full object-cover opacity-[0.12] pointer-events-none" />
//         <div className="absolute inset-0 bg-gradient-to-tr from-white/40 via-transparent to-white/40"></div>
//       </div>

//       <div className="bg-white/95 backdrop-blur-sm w-full max-w-4xl min-h-[580px] rounded-[40px] overflow-hidden flex flex-col md:flex-row shadow-[0_20px_60px_rgba(0,0,0,0.12)] border border-white/50 relative z-10">
        
//         {/* القسم الجانبي الأيمن */}
//         <div className="md:w-[42%] bg-[#DDEBFA] p-8 flex flex-col items-center justify-center text-center border-l border-[#25527E]/5">
//            <div className="bg-white p-5 rounded-full shadow-lg mb-6 border border-[#25527E]/10">
//               <ShieldCheck className="w-14 h-14 text-[#25527E]" />
//            </div>
//            <h2 className="text-[#25527E] text-2xl font-[800] mb-2">أمان الحساب</h2>
//            <p className="text-[#25527E] text-sm font-bold opacity-70 leading-relaxed px-4">
//              {step === 'login' 
//                ? "تحقق من هويتك لاستعادة الوصول إلى حسابك" 
//                : "قم بتعيين كلمة مرور جديدة قوية لحماية بياناتك"}
//            </p>
//            <div className="w-12 h-[2px] bg-[#25527E]/20 mt-8 rounded-full"></div>
//         </div>

//         {/* قسم المدخلات (الأيسر) */}
//         <div className="md:w-[58%] p-8 md:p-14 flex flex-col justify-center bg-white">
//           <div className="max-w-sm mx-auto w-full">
            
//             <h2 className="text-3xl font-[800] text-[#25527E] mb-2 text-center">
//               {step === STEPS.LOGIN ? 'نسيت كلمة المرور؟' : 'إعادة التعيين'}
//             </h2>
//             <p className="text-gray-400 text-center font-bold text-sm mb-10">
//               {step === STEPS.LOGIN
//                 ? 'أدخل بريدك الإلكتروني لنرسل لك رمز التحقق' 
//                 : 'أدخل الرمز المرسل وكلمة المرور الجديدة'}
//             </p>

//             {step === STEPS.LOGIN ? (
//               <form 
//                 onSubmit={(e) => { e.preventDefault(); handleForgotPassword(email); }} 
//                 className="space-y-6 animate-in fade-in slide-in-from-left-4"
//               >
//                 <div className="relative group">
//                   <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#25527E] z-10" />
//                   <input
//                     type="email"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     placeholder="البريد الإلكتروني"
//                     className={inputClass}
//                     required
//                     disabled={forgotLoading}
//                   />
//                 </div>

//                 <button 
//                   type="submit" 
//                   disabled={forgotLoading}
//                   className="w-full bg-[#25527E] text-white font-bold py-4 rounded-2xl shadow-xl flex items-center justify-center gap-3 group transition-all hover:bg-[#1a3a5a] disabled:bg-gray-400"
//                 >
//                   {forgotLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
//                     <>
//                       <span>إرسال رمز التحقق</span>
//                       <ArrowRight className="w-5 h-5 rotate-180 transition-transform group-hover:translate-x-[-5px]" />
//                     </>
//                   )}
//                 </button>
//               </form>
//             ) : (
//               <form 
//                 onSubmit={(e) => { e.preventDefault(); handleResetPassword(newPassword, confirmPassword); }} 
//                 className="space-y-4 animate-in fade-in slide-in-from-left-4"
//               >
//                 {/* الإيميل (للقراءة فقط) */}
//                 <div className="relative opacity-60">
//                   <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 z-10" />
//                   <input type="email" value={email} disabled className={inputClass} />
//                 </div>

//                 {/* رمز التحقق */}
//                 <div className="relative group">
//                   <Hash className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#25527E] z-10" />
//                   <input
//                     type="text"
//                     placeholder="رمز التحقق (6 أرقام)"
//                     value={otp.join("")}
//                    onChange={(e) => {
//                       const val = e.target.value.replace(/\D/g, ""); // نأخذ الأرقام فقط
//                       const newOtp = new Array(6).fill(""); // ننشئ مصفوفة فارغة تماماً
                      
//                       // نوزع الأرقام المدخلة (حتى 6 أرقام) على المصفوفة الجديدة
//                       val.split("").slice(0, 6).forEach((char, i) => {
//                           newOtp[i] = char;
//                       });
                      
//                       setOtp(newOtp);
//                   }}
//                     className={inputClass}
//                     required
//                     disabled={resetLoading}
//                   />
//                 </div>

//                 {/* كلمة المرور الجديدة */}
//                 <div className="relative group">
//                   <Key className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#25527E] z-10" />
//                   <input
//                     type="password"
//                     placeholder="كلمة المرور الجديدة"
//                     value={newPassword}
//                     onChange={(e) => setNewPassword(e.target.value)}
//                     className={inputClass}
//                     required
//                     disabled={resetLoading}
//                   />
//                 </div>

//                 {/* تأكيد كلمة المرور */}
//                 <div className="relative group">
//                   <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#25527E] z-10" />
//                   <input
//                     type="password"
//                     placeholder="تأكيد كلمة المرور"
//                     value={confirmPassword}
//                     onChange={(e) => setConfirmPassword(e.target.value)}
//                     className={inputClass}
//                     required
//                     disabled={resetLoading}
//                   />
//                 </div>

//                 <button 
//                   type="submit" 
//                   disabled={resetLoading}
//                   className="w-full bg-[#25527E] text-white font-bold py-4 rounded-2xl shadow-xl transition-all hover:bg-[#1a3a5a] flex items-center justify-center gap-2 disabled:bg-gray-400"
//                 >
//                   {resetLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
//                     <>
//                       <CheckCircle2 className="w-5 h-5" />
//                       <span>تحديث كلمة المرور</span>
//                     </>
//                   )}
//                 </button>
                
//                 <button 
//                   type="button" 
//                   onClick={() => setStep(STEPS.LOGIN)} 
//                   className="w-full text-xs font-bold text-gray-400 hover:text-[#25527E] disabled:opacity-50"
//                   disabled={resetLoading}
//                 >
//                   لم يصلك الرمز؟ إعادة المحاولة
//                 </button>
//               </form>
//             )}

//             <div className="mt-10 text-center">
//               <Link to="/login" className="text-gray-400 text-sm font-bold hover:text-[#25527E] inline-flex items-center gap-2">
//                 <ArrowLeft className="w-4 h-4 rotate-180" />
//                 العودة لتسجيل الدخول
//               </Link>
//             </div>

//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }




import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, ArrowRight, ShieldCheck, Key, Hash, CheckCircle2, Loader2, Lock ,MoveRight} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth/index';
import { STEPS } from '../../shared/constants/authSteps';
import { AuthLayout } from '../../components/auth/AuthLayout';
import { AuthInput } from '../../components/auth/AuthInput';
import { AuthButton } from '../../components/auth/AuthButton';
import { AuthCard } from '../../components/auth/AuthCard';
import { PasswordField } from '../../components/auth/PasswordField';
import { AuthSidebar } from '../../components/auth/AuthSidebar';
import { OtpInput } from '../../components/auth/OtpInput';
export function Forgot_Reset_Password() {
  const {
    step, setStep,
    email, setEmail,
    otp, setOtp,   
  inputRefs,
  handleOtpChange,
  handleOtpKeyDown,
    handleForgotPassword, forgotLoading,
    handleResetPassword, resetLoading, showPassword, setShowPassword,
  } = useAuth();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
// const inputRefs = useRef([]);
  return (
    <AuthLayout sidebarContent={
            <AuthSidebar 
              variant="security" 
              description={step === STEPS.LOGIN 
                ? "تحقق من هويتك لاستعادة الوصول إلى حسابك" 
                : "قم بتعيين كلمة مرور جديدة قوية لحماية بياناتك"} 
            />
          }>
      <AuthCard
        title={step === STEPS.LOGIN ? 'نسيت كلمة المرور؟' : 'إعادة التعيين'}
        footer={
          <Link to="/login" className="text-gray-400 text-sm font-bold hover:text-[#25527E] inline-flex items-center gap-2 transition-colors">
            <ArrowLeft className="w-4 h-4 rotate-180" />
            العودة لتسجيل الدخول
          </Link>
        }
      >
        <p className="text-gray-400 text-center font-bold text-sm mb-10 -mt-8">
          {step === STEPS.LOGIN
            ? 'أدخل بريدك الإلكتروني لنرسل لك رمز التحقق' 
            : 'أدخل الرمز المرسل وكلمة المرور الجديدة'}
        </p>

        {step === STEPS.LOGIN ? (
          <form onSubmit={(e) => { e.preventDefault(); handleForgotPassword(email); }} className="space-y-6 animate-in fade-in slide-in-from-left-4">
            <AuthInput
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="البريد الإلكتروني"
              icon={Mail}
              required
              disabled={forgotLoading}
            />
            <AuthButton type="submit" loading={forgotLoading} icon={MoveRight}>
              إرسال رمز التحقق
            </AuthButton>
          </form>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); handleResetPassword(newPassword, confirmPassword); }} className="space-y-4 animate-in fade-in slide-in-from-left-4">
            <AuthInput type="email" value={email} disabled icon={Mail} className="opacity-60" />
            <p className="text-gray-400 text-center font-bold text-sm mb-4">
                أدخل رمز التحقق المرسل إلى بريدك الإلكتروني
              </p>
            <OtpInput
                otp={otp}
                inputRefs={inputRefs}
                onChange={handleOtpChange}
                onKeyDown={handleOtpKeyDown}
              />
              <PasswordField
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                showPassword={showPassword}
                setShowPassword={setShowPassword}
                placeholder="كلمة المرور الجديدة"
              />
              <PasswordField
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                showPassword={showPassword}
                setShowPassword={setShowPassword}
                placeholder="تأكيد كلمة المرور"
                name="password_confirmation"
              />
            <AuthButton type="submit" loading={resetLoading} icon={CheckCircle2}>
              تحديث كلمة المرور
            </AuthButton>
            
            <button 
              type="button" 
              onClick={() => setStep(STEPS.LOGIN)} 
              className="w-full text-xs font-bold text-gray-400 hover:text-[#25527E] disabled:opacity-50 pt-2"
              disabled={resetLoading}
            >
              لم يصلك الرمز؟ إعادة المحاولة
            </button>
          </form>
        )}
      </AuthCard>
    </AuthLayout>
  );
}