// import React from 'react';

// export const AuthCard = ({ title, children, footer }) => {
//   return (
//     <>
//       <h2 className="text-3xl font-[800] text-[#25527E] mb-10 text-center">{title}</h2>

//       {children}
//       {footer && <div className="mt-8 text-center">{footer}</div>}
//     </>
//   );
// };



// داخل AuthCard.jsx بعد التعديل 
export const AuthCard = ({ title, children, footer }) => {
  return (
    <>
      {/* العنوان بظل خفيف ليبرز فوق الزجاج */}
      <h2 className="text-3xl font-[800] text-[#25527E] mb-10 text-center drop-shadow-sm">
        {title}
      </h2>
      {children}
      {footer && <div className="mt-8 text-center text-[#25527E]/70">{footer}</div>}
    </>
  );
};