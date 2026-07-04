// import React from 'react';
// import { Loader2 } from 'lucide-react';

// export const AuthButton = ({ children, loading, icon: Icon, ...props }) => {
//   return (
//     <button
//       {...props}
//       disabled={loading || props.disabled}
//       className={`w-full bg-[#25527E] text-white font-bold py-4 rounded-2xl shadow-xl flex items-center justify-center gap-3 transition-all group disabled:opacity-70 active:scale-[0.98] hover:bg-[#1a3a5a] ${props.className || ''}`}
//     >
//       {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
//         <>
//           <span>{children}</span>
//           {Icon && <Icon className="w-5 h-5 transition-transform group-hover:translate-x-[-5px]" />}
//         </>
//       )}
//     </button>
//   );
// };


import React from 'react';
import { Loader2 } from 'lucide-react';

export const AuthButton = ({ children, loading, icon: Icon, ...props }) => {
  return (
    <button
      {...props}
      disabled={loading || props.disabled}
      // قبل التعديل
      // className={`w-full bg-[#25527E] text-white font-[900] py-4 rounded-2xl shadow-xl flex items-center justify-center gap-3 transition-all group disabled:opacity-70 active:scale-[0.98] hover:bg-[#1a3a5a] ${props.className || ''}`}
      // بعد التعديل
      className={`w-full 
        /* التعديل: تدرج أزرق حيوي مع ظل مرتفع */
        bg-gradient-to-r from-[#25527E] to-[#1d6ea9] 
        text-white font-[800] py-4 rounded-2xl 
        shadow-[0_10px_25px_rgba(37,82,126,0.3)] 
        flex items-center justify-center gap-3 
        transition-all active:scale-[0.97] 
        hover:brightness-110 ${props.className || ''}`}
    >
      {loading ? (
        <Loader2 className="w-5 h-5 animate-spin" />
      ) : (
        <>
          <span className="text-lg">{children}</span>

          {Icon && (
            <Icon 
              className="w-5 h-5 backdrop-blur-sm transition-transform group-hover:-translate-x-2" 
              strokeWidth={3.5}
              style={{ transform: 'scaleX(-1)' }} 
            />
          )}
        </>
      )}
    </button>
  );
};