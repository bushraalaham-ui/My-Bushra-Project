import React from "react";
export function OtpInput({
  otp,
  setOtp, 
  inputRefs,
  onChange,   
  onKeyDown,  
}) {
  return (
    <div className="grid grid-cols-6 gap-2 mt-6 mx-auto w-fit" dir="ltr">
      {otp.map((digit, index) => (
        <input 
          key={index}
          type="text"
          maxLength={1}
          value={digit}
          ref={(el) => (inputRefs.current[index] = el)}
          onChange={(e) => onChange(e.target.value, index)}
          onKeyDown={(e) => onKeyDown(e, index)}
          // قبل التعديل
          // className="w-10 h-12 md:w-12 md:h-14 border-2 text-center border-gray-200 rounded-xl text-2xl font-black text-[#25527E] focus:border-[#25527E] outline-none transition-all bg-gray-50/50"
          // بعد التعديل
          className="w-10 h-12 md:w-12 md:h-14 border-2 text-center 
            border-white/40 rounded-xl text-2xl font-black 
            text-[#25527E] focus:border-[#25527E] outline-none 
            transition-all bg-white/40 backdrop-blur-sm"
        />
      ))}
    </div>
  );
}