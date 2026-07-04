


// import React from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import { useRegister } from '../../hooks/useAuth/useRegister';
// import { 
//   UserCircle, Mail, Phone, Lock, CheckCircle2, 
//   Award, ShieldCheck, ArrowRight,
//   Camera, Loader2, Stethoscope, FileText
// } from 'lucide-react';

// export function UserJoinRequest() {
//   const navigate = useNavigate();
//   const {
//     formData, setFormData, currentStep, isSubmitted,
//     registerMutation, handleChange, handleSubmit, prevStep
//   } = useRegister();

//   const steps = [
//     { id: 1, label: 'الشخصية', icon: UserCircle },
//     { id: 2, label: 'المهنية', icon: Award },
//     { id: 3, label: 'الحماية', icon: ShieldCheck },
//   ];

//   const inputClass = "w-full pr-12 pl-4 py-4 bg-gray-50/50 border border-gray-100 rounded-2xl focus:border-[#25527E] focus:bg-white outline-none text-right font-[600] shadow-sm transition-all placeholder:text-gray-400 text-[#25527E]";

//   return (
//     <div className="min-h-screen w-full flex items-center justify-center bg-white p-4 font-['Cairo'] relative overflow-hidden" dir="rtl">
      
//       {/* الخلفية الموحدة لجميع الحالات */}
//       <div className="absolute inset-0 z-0">
//         <img src="/background.png" alt="DNA Background" className="w-full h-full object-cover opacity-[0.12] pointer-events-none" />
//         <div className="absolute inset-0 bg-gradient-to-tr from-white/40 via-transparent to-white/40"></div>
//       </div>

//       {isSubmitted ? (
//         /* واجهة النجاح */
//         <div className="bg-white/95 backdrop-blur-sm p-12 rounded-[40px] shadow-[0_20px_60px_rgba(0,0,0,0.12)] max-w-md w-full text-center border border-white relative z-10 animate-in zoom-in-95 duration-300">
//           <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
//             <CheckCircle2 className="w-10 h-10" />
//           </div>
//           <h2 className="text-2xl font-[800] text-[#25527E] mb-3">تم استلام طلبك!</h2>
//           <p className="text-gray-500 font-bold mb-8 leading-relaxed">شكراً لانضمامك لعيادة الرواد. سنقوم بمراجعة بياناتك والرد عليك قريباً .</p>
//           <button onClick={() => navigate('/login')} className="w-full bg-[#25527E] text-white font-bold py-4 rounded-2xl shadow-lg hover:bg-[#1a3a5a] transition-all">العودة لتسجيل الدخول</button>
//         </div>
//       ) : (
//         /* واجهة النموذج الأساسية */
//         <div className="bg-white/95 backdrop-blur-sm w-full max-w-5xl min-h-[700px] rounded-[40px] overflow-hidden flex flex-col md:flex-row shadow-[0_20px_60px_rgba(0,0,0,0.12)] border border-white/50 relative z-10 animate-in fade-in duration-500">
          
//           {/* القسم الأيمن - الشعار والتقدم */}
//           <div className="md:w-[40%] bg-[#DDEBFA] p-8 flex flex-col items-center justify-center text-center relative border-l border-[#25527E]/5">
//             <div className="bg-white p-1 rounded-full inline-block mb-4 shadow-lg border border-[#25527E]/10">
//               <div className="rounded-full overflow-hidden bg-white flex items-center justify-center w-32 h-32">
//                 <img src="/logo.jpg" alt="Pioneers Clinic" className="w-[85%] h-[85%] object-contain" />
//               </div>
//             </div>
//             <h1 className="text-[#25527E] text-xl font-[800] mb-1">عيادة الرواد الاستشارية</h1>
//             <p className="opacity-75 uppercase tracking-widest font-bold text-[10px]">Visionary Medical Approach</p>
            
//             <div className="mt-12 w-full px-6">
//               <p className="text-[#25527E] font-bold text-sm mb-6">انضم لنخبة الأطباء والإداريين في صرحنا الطبي المتميز</p>
//               <div className="flex justify-center gap-3">
//                 {steps.map(s => (
//                   <div key={s.id} className={`h-2 rounded-full transition-all duration-500 ${s.id === currentStep ? 'bg-[#25527E] w-8' : 'bg-[#25527E]/20 w-2'}`}></div>
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* القسم الأيسر - النموذج */}
//           <div className="md:w-[60%] p-8 md:p-12 flex flex-col justify-center bg-white">
//             <div className="max-w-md mx-auto w-full">
//               <header className="mb-10 text-center">
//                 <h2 className="text-2xl font-[800] text-[#25527E] mb-6">طلب انضمام جديد</h2>
//                 <div className="flex items-center justify-center gap-6">
//                   {steps.map((step) => (
//                     <div key={step.id} className="flex flex-col items-center gap-2">
//                       <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 ${step.id === currentStep ? 'bg-[#25527E] text-white shadow-xl scale-110' : step.id < currentStep ? 'bg-emerald-500 text-white' : 'bg-gray-100 text-gray-400'}`}>
//                         {step.id < currentStep ? <CheckCircle2 className="w-6 h-6" /> : <step.icon className="w-6 h-6" />}
//                       </div>
//                       <span className={`text-[10px] font-bold ${step.id === currentStep ? 'text-[#25527E]' : 'text-gray-400'}`}>{step.label}</span>
//                     </div>
//                   ))}
//                 </div>
//               </header>

//               <form onSubmit={handleSubmit} className="space-y-4">
//                 {/* المرحلة 1 */}
//                 {currentStep === 1 && (
//                   <div className="space-y-4 animate-in fade-in slide-in-from-left-4 duration-300">
//                     <div className="grid grid-cols-2 gap-3 p-1 bg-gray-50 rounded-2xl border border-gray-100">
//                       {['doctor', 'secretary'].map(role => (
//                         <button key={role} type="button" onClick={() => setFormData(p => ({...p, role}))} className={`py-3 rounded-xl font-bold text-sm transition-all ${formData.role === role ? 'bg-[#25527E] text-white shadow-md' : 'text-gray-400 hover:bg-gray-100'}`}>
//                           {role === 'doctor' ? 'طبيب' : 'إداري'}
//                         </button>
//                       ))}
//                     </div>
//                     <div className="relative">
//                       <UserCircle className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
//                       <input name="name" value={formData.name} required onChange={handleChange} className={inputClass} placeholder="الاسم الكامل" />
//                     </div>
//                     <div className="relative">
//                       <div className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 flex items-center justify-center pointer-events-none">
//                         <div className="w-2 h-2 rounded-full bg-gray-300"></div>
//                       </div>
//                       <select name="gender" value={formData.gender} required onChange={handleChange} className={`${inputClass} appearance-none cursor-pointer`}>
//                         <option value="" disabled>الجنس</option>
//                         <option value="male">ذكر</option>
//                         <option value="female">أنثى</option>
//                       </select>
//                       <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">▼</div>
//                     </div>
//                     <div className="relative">
//                       <Mail className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
//                       <input name="email" type="email" value={formData.email} required onChange={handleChange} className={inputClass} placeholder="البريد الإلكتروني" />
//                     </div>
//                     <div className="relative">
//                       <Phone className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
//                       <input name="phone" value={formData.phone} required onChange={handleChange} className={inputClass} placeholder="رقم الهاتف" />
//                     </div>
//                   </div>
//                 )}

//                 {/* المرحلة 2 */}
//                 {currentStep === 2 && (
//                   <div className="space-y-4 animate-in fade-in slide-in-from-left-4 duration-300">
//                     {formData.role === 'doctor' ? (
//                       <>
//                         <div className="grid grid-cols-2 gap-3">
//                           <div className="relative"><Stethoscope className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" /><input name="specialization" value={formData.specialization} required onChange={handleChange} className={inputClass} placeholder="التخصص" /></div>
//                           <div className="relative"><Award className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" /><input name="department" value={formData.department} required onChange={handleChange} className={inputClass} placeholder="القسم" /></div>
//                         </div>
//                         <input name="license_number" value={formData.license_number} required onChange={handleChange} className={inputClass} placeholder="رقم مزاولة المهنة" />
//                         <input name="years_of_experience" type="number" value={formData.years_of_experience} required onChange={handleChange} className={inputClass} placeholder="سنوات الخبرة" />
//                         <div className="relative"><FileText className="absolute right-4 top-4 w-5 h-5 text-gray-400" /><textarea name="bio" value={formData.bio} onChange={handleChange} className={`${inputClass} h-24 resize-none pt-4`} placeholder="نبذة قصيرة عن سيرتكم المهنية..." /></div>
//                       </>
//                     ) : (
//                       <>
//                         <div className="space-y-1"><label className="text-xs font-bold text-[#25527E] mr-2">تاريخ التعيين</label><input name="hire_date" type="date" value={formData.hire_date} required onChange={handleChange} className={inputClass} /></div>
//                         <div className="space-y-1"><label className="text-xs font-bold text-[#25527E] mr-2">فترة الدوام</label><select name="work_shift" value={formData.work_shift} onChange={handleChange} className={inputClass}><option value="morning">دوام صباحي</option><option value="evening">دوام مسائي</option></select></div>
//                       </>
//                     )}
//                   </div>
//                 )}

//                 {/* المرحلة 3 */}
//                 {currentStep === 3 && (
//                   <div className="space-y-4 animate-in fade-in slide-in-from-left-4 duration-300">
//                     <div className="relative"><Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" /><input name="password" type="password" required onChange={handleChange} className={inputClass} placeholder="كلمة المرور" /></div>
//                     <div className="relative"><Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" /><input name="password_confirmation" type="password" required onChange={handleChange} className={inputClass} placeholder="تأكيد كلمة المرور" /></div>
//                     <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-gray-200 rounded-[2.5rem] bg-gray-50/50 cursor-pointer hover:border-[#25527E] transition-all group overflow-hidden">
//                       <Camera className="w-6 h-6 text-[#25527E] mb-2 group-hover:scale-110 transition-transform" />
//                       <span className="text-xs font-bold text-gray-400">{formData.profile_image ? formData.profile_image.name : 'ارفق صورة شخصية حديثة'}</span>
//                       <input type="file" name="profile_image" className="hidden" onChange={handleChange} />
//                     </label>
//                   </div>
//                 )}

//                 <div className="flex flex-col gap-3 pt-6">
//                   <button type="submit" disabled={registerMutation?.isPending} className="w-full bg-[#25527E] text-white font-[800] py-4 rounded-2xl shadow-xl flex items-center justify-center gap-3 transition-all hover:bg-[#1a3a5a] disabled:opacity-70">
//                     {registerMutation?.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <><span>{currentStep === 3 ? 'إرسال طلب الانضمام' : 'الخطوة التالية'}</span>{currentStep < 3 && <ArrowRight className="w-5 h-5 rotate-180" />}</>}
//                   </button>
//                   {currentStep > 1 && <button type="button" onClick={prevStep} className="text-sm font-bold text-gray-400 hover:text-[#25527E] py-2 transition-colors">العودة للخطوة السابقة</button>}
//                 </div>
//                  {currentStep === 1 && (
//                 <div className="text-center mt-6">
//                   <span className="text-gray-400 text-sm font-bold">لديك حساب بالفعل؟ </span>
//                   <Link to="/login" className="text-[#25527E] text-sm font-[800] hover:underline">تسجيل الدخول</Link>
//                 </div>
//               )}
//               </form>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }



import {React,useState} from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useRegister } from '../../hooks/useAuth/useRegister';
import { 
  UserCircle, Mail, Phone, Lock, CheckCircle2, 
  Award, ShieldCheck, ArrowRight,
  Camera, Loader2, Stethoscope, FileText,MoveLeft
} from 'lucide-react';
import { AuthLayout } from '../../components/auth/AuthLayout';
import { AuthInput } from '../../components/auth/AuthInput';
import { AuthButton } from '../../components/auth/AuthButton';
import { AuthCard } from '../../components/auth/AuthCard';
import { PasswordField } from '../../components/auth/PasswordField';
import { AuthSidebar } from '../../components/auth/AuthSidebar';  
export function UserJoinRequest() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const {
    formData, setFormData, currentStep, isSubmitted,
    registerMutation, handleChange, handleSubmit, prevStep
  } = useRegister();

  const steps = [
    { id: 1, label: 'الشخصية', icon: UserCircle },
    { id: 2, label: 'المهنية', icon: Award },
    { id: 3, label: 'الحماية', icon: ShieldCheck },
  ];
  
        if (isSubmitted) {
          return (
      <AuthLayout sidebarContent={
        <AuthSidebar 
          variant="steps" 
          steps={steps} 
          currentStep={currentStep} 
        />
      }>     
        <div className="text-center animate-in zoom-in-95 duration-300">
                <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h2 className="text-2xl font-[800] text-[#25527E] mb-3">تم استلام طلبك!</h2>
                <p className="text-gray-500 font-bold mb-8 leading-relaxed">شكراً لانضمامك لعيادة الرواد. سنقوم بمراجعة بياناتك والرد عليك قريباً.</p>
                <AuthButton onClick={() => navigate('/login')}>العودة لتسجيل الدخول</AuthButton>
              </div>
            </AuthLayout>
          );
        }

        return (
        <AuthLayout 
          sidebarContent={
            <AuthSidebar 
              variant="steps" 
              steps={steps} 
              currentStep={currentStep} 
            />
          }
        >     
        <header className="mb-10 text-center">
        <h2 className="text-2xl font-[800] text-[#25527E] mb-6">طلب انضمام جديد</h2>
        <div className="flex items-center justify-center gap-6">
          {steps.map((step) => (
            <div key={step.id} className="flex flex-col items-center gap-2">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 ${step.id === currentStep ? 'bg-[#25527E] text-white shadow-xl scale-110' : step.id < currentStep ? 'bg-emerald-500 text-white' : 'bg-gray-100 text-gray-400'}`}>
                {step.id < currentStep ? <CheckCircle2 className="w-6 h-6" /> : <step.icon className="w-6 h-6" />}
              </div>
              <span className={`text-[10px] font-bold ${step.id === currentStep ? 'text-[#25527E]' : 'text-gray-400'}`}>{step.label}</span>
            </div>
          ))}
        </div>
      </header>

      <form onSubmit={handleSubmit} className="space-y-4">
        {currentStep === 1 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-left-4 duration-300">
            <div className="grid grid-cols-2 gap-3 p-1 bg-gray-50 rounded-2xl border border-gray-100">
              {['doctor', 'secretary'].map(role => (
                <button key={role} type="button" onClick={() => setFormData(p => ({...p, role}))} className={`py-3 rounded-xl font-bold text-sm transition-all ${formData.role === role ? 'bg-[#25527E] text-white shadow-md' : 'text-gray-400 hover:bg-gray-100'}`}>
                  {role === 'doctor' ? 'طبيب' : 'إداري'}
                </button>
              ))}
            </div>
            <AuthInput name="name" value={formData.name} required onChange={handleChange} icon={UserCircle} placeholder="الاسم الكامل" />
            
            <div className="relative">
              <select name="gender" value={formData.gender} required onChange={handleChange} className="w-full pr-12 pl-10 py-4 bg-gray-50/50 border border-gray-100 rounded-2xl focus:border-[#25527E] outline-none text-right font-[600] appearance-none cursor-pointer">
                <option value="" disabled>الجنس</option>
                <option value="male">ذكر</option>
                <option value="female">أنثى</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-gray-300"></div>
              <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 text-xs">▼</div>
            </div>

            <AuthInput name="email" type="email" value={formData.email} required onChange={handleChange} icon={Mail} placeholder="البريد الإلكتروني" />
            <AuthInput name="phone" value={formData.phone} required onChange={handleChange} icon={Phone} placeholder="رقم الهاتف" />
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-left-4 duration-300">
            {formData.role === 'doctor' ? (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <AuthInput name="specialization" value={formData.specialization} required onChange={handleChange} icon={Stethoscope} placeholder="التخصص" />
                  <AuthInput name="department" value={formData.department} required onChange={handleChange} icon={Award} placeholder="القسم" />
                </div>
                <AuthInput name="license_number" value={formData.license_number} required onChange={handleChange} placeholder="رقم مزاولة المهنة" />
                <AuthInput name="years_of_experience" type="number" value={formData.years_of_experience} required onChange={handleChange} placeholder="سنوات الخبرة" />
                <div className="relative">
                  <FileText className="absolute right-4 top-4 w-5 h-5 text-gray-400" />
                  <textarea name="bio" value={formData.bio} onChange={handleChange} className="w-full pr-12 pl-4 py-4 bg-gray-50/50 border border-gray-100 rounded-2xl focus:border-[#25527E] outline-none text-right font-[600] h-24 resize-none pt-4" placeholder="نبذة قصيرة عن سيرتكم المهنية..." />
                </div>
              </>
            ) : (
              <>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#25527E] mr-2">تاريخ التعيين</label>
                  <AuthInput name="hire_date" type="date" value={formData.hire_date} required onChange={handleChange} />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#25527E] mr-2">فترة الدوام</label>
                  <select name="work_shift" value={formData.work_shift} onChange={handleChange} className="w-full pr-4 pl-4 py-4 bg-gray-50/50 border border-gray-100 rounded-2xl focus:border-[#25527E] outline-none text-right font-[600]">
                    <option value="morning">دوام صباحي</option>
                    <option value="evening">دوام مسائي</option>
                  </select>
                </div>
              </>
            )}
          </div>
        )}

        {currentStep === 3 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-left-4 duration-300">
          <PasswordField
            value={formData.password}
            onChange={handleChange}
            showPassword={showPassword}
            setShowPassword={setShowPassword}
            placeholder="كلمة المرور"
            name="password"
          />            
          <PasswordField
            value={formData.password_confirmation}
            onChange={handleChange}
            showPassword={showPassword}
            setShowPassword={setShowPassword}
            placeholder="تأكيد كلمة المرور"
            name="password_confirmation"
/>            <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-gray-200 rounded-[2.5rem] bg-gray-50/50 cursor-pointer hover:border-[#25527E] transition-all group overflow-hidden">
              <Camera className="w-6 h-6 text-[#25527E] mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-bold text-gray-400 px-4 text-center">{formData.profile_image ? formData.profile_image.name : 'ارفق صورة شخصية حديثة'}</span>
              <input type="file" name="profile_image" className="hidden" onChange={handleChange} />
            </label>
          </div>
        )}

        <div className="flex flex-col gap-3 pt-6">
          <AuthButton type="submit" loading={registerMutation?.isPending} icon={currentStep < 3 ? ArrowRight : null}>
            {currentStep === 3 ? 'إرسال طلب الانضمام' : 'الخطوة التالية'}
          </AuthButton>
          
          {currentStep > 1 && (
            <button type="button" onClick={prevStep} className="text-sm font-bold text-gray-400 hover:text-[#25527E] py-2 transition-colors">
              العودة للخطوة السابقة
            </button>
          )}
        </div>

        {currentStep === 1 && (
          <div className="text-center mt-6">
            <span className="text-gray-400 text-sm font-bold">لديك حساب بالفعل؟ </span>
            <Link to="/login" className="text-[#25527E] text-sm font-[800] hover:underline">تسجيل الدخول</Link>
          </div>
        )}
      </form>
    </AuthLayout>
  );
}