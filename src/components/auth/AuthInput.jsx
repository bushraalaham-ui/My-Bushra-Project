// import React from 'react';

// export const AuthInput = ({ icon: Icon, error, ...props }) => {
//   return (
//     <div className="relative group w-full">
//       {Icon && <Icon className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#25527E] z-10" />}
//       {/* <input
//         {...props}
//         className={`w-full pr-12 pl-4 py-4 bg-gray-50/50 border border-gray-100 rounded-2xl focus:border-[#25527E] outline-none text-right font-[500] shadow-sm transition-all placeholder:text-gray-400 disabled:opacity-50 ${props.className || ''}`}
//       /> */}
//       {/* بعد التعديل */}
//       <input
//   {...props}
//   className={`w-full pr-12 pl-4 py-4 
//     bg-white/20 
//     backdrop-blur-sm
//     border border-white/30 
//     rounded-2xl 
//     focus:bg-white/40 focus:border-[#25527E] 
//     outline-none text-right font-[600] 
//     shadow-inner transition-all 
//     placeholder:text-[#25527E]/40 text-[#1e2130] 
//     ${props.className || ''}`}
//     />
  
//       {error && <span className="text-red-500 text-[10px] mt-1 block mr-2 font-bold">{error}</span>}
//     </div>
//   );
// };





import React from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';

export const AuthInput = ({
  icon: Icon,
  error,
  success,
  disabled,
  ...props
}) => {
  return (
    <div className="w-full">
      <div className="relative group">

        {/* Left Icon (state based) */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 z-10">
          {error ? (
            <AlertCircle className="w-5 h-5 text-red-500" />
          ) : success ? (
            <CheckCircle2 className="w-5 h-5 text-green-500" />
          ) : null}
        </div>

        {/* Right Icon */}
        {Icon && (
          <Icon className={`
            absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 z-10 transition-all
            ${error ? 'text-red-400' : 'text-gray-400 group-focus-within:text-[#25527E]'}
          `} />
        )}

        <input
          {...props}
          disabled={disabled}
          className={`
            w-full pr-12 pl-12 py-4 
            bg-white/20 backdrop-blur-sm
            border rounded-2xl
            text-right font-[600]
            shadow-inner transition-all duration-200
            placeholder:text-[#25527E]/40 text-[#1e2130]

            ${disabled ? 'opacity-50 cursor-not-allowed' : ''}

            ${
              error
                ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200'
                : success
                ? 'border-green-400 focus:border-green-500 focus:ring-2 focus:ring-green-200'
                : 'border-white/30 focus:border-[#25527E] focus:ring-2 focus:ring-[#25527E]/20'
            }

            focus:bg-white/40 outline-none
          `}
        />
      </div>

      {/* Error Message */}
      {error && (
        <p className="text-red-500 text-xs mt-1 mr-2 font-medium">
          {error}
        </p>
      )}
    </div>
  );
};