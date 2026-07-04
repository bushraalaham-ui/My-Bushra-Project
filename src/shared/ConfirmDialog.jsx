// import { AlertTriangle } from "lucide-react";

// export function ConfirmDialog({
//   isOpen,
//   onClose,
//   onConfirm,
//   title = "تأكيد العملية",
//   message = "هل أنت متأكد من تنفيذ هذا الإجراء؟",
//   confirmText = "تأكيد",
//   cancelText = "إلغاء",
//   type = "danger", // danger | warning
//   loading = false
// }) {
//   if (!isOpen) return null;

//   const colors = {
//     danger: "bg-red-50 text-red-500",
//     warning: "bg-yellow-50 text-yellow-500"
//   };

//   return (
//     <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      
//       {/* الخلفية */}
//       <div
//         className="absolute inset-0 bg-black/40 backdrop-blur-sm"
//         onClick={onClose}
//       />

//       {/* المحتوى */}
//       <div className="relative bg-white w-full max-w-md rounded-[2rem] shadow-2xl p-6 animate-in zoom-in-95">

//         {/* أيقونة */}
//         <div className="flex justify-center mb-4">
//           <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${colors[type]}`}>
//             <AlertTriangle size={28} />
//           </div>
//         </div>

//         {/* العنوان */}
//         <h2 className="text-center font-black text-lg text-gray-800 mb-2">
//           {title}
//         </h2>

//         {/* النص */}
//         <p className="text-center text-gray-500 text-sm leading-relaxed mb-6">
//           {message}
//         </p>

//         {/* الأزرار */}
//         <div className="flex gap-3">
//           <button
//             onClick={onClose}
//             className="flex-1 py-3 rounded-xl bg-gray-100 text-gray-700 font-bold hover:bg-gray-200 transition"
//           >
//             {cancelText}
//           </button>

//           <button
//             onClick={onConfirm}
//             disabled={loading}
//             className={`flex-1 py-3 rounded-xl font-bold text-white transition ${
//               type === "danger"
//                 ? "bg-red-500 hover:bg-red-600"
//                 : "bg-yellow-500 hover:bg-yellow-600"
//             } ${loading ? "opacity-50" : ""}`}
//           >
//             {loading ? "جاري..." : confirmText}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }




import { useEffect } from "react";
import ReactDOM from "react-dom";
import { AlertTriangle, Info, CheckCircle } from "lucide-react";

const icons = {
  danger: <AlertTriangle size={28} />,
  warning: <AlertTriangle size={28} />,
  info: <Info size={28} />,
  success: <CheckCircle size={28} />
};

const colors = {
  danger: "bg-red-50 text-red-500",
  warning: "bg-yellow-50 text-yellow-500",
  info: "bg-blue-50 text-blue-500",
  success: "bg-green-50 text-green-500"
};

export function Dialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = "تأكيد",
  cancelText = "إلغاء",
  type = "info",
  loading = false,
  hideCancel = false
}) {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-4">
      
      {/* الخلفية */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* المحتوى */}
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-6 animate-[fadeIn_.2s_ease]">
        
        {/* icon */}
        <div className="flex justify-center mb-4">
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${colors[type]}`}>
            {icons[type]}
          </div>
        </div>

        {/* title */}
        <h2 className="text-center font-black text-lg text-gray-800 mb-2">
          {title}
        </h2>

        {/* message */}
        <p className="text-center text-gray-500 text-sm mb-6 leading-relaxed">
          {message}
        </p>

        {/* actions */}
        <div className="flex gap-3">
          {!hideCancel && (
            <button
              onClick={onClose}
              className="flex-1 py-3 rounded-xl bg-gray-100 text-gray-700 font-bold hover:bg-gray-200 transition"
            >
              {cancelText}
            </button>
          )}

          <button
            onClick={onConfirm}
            disabled={loading}
            className={`flex-1 py-3 rounded-xl font-bold text-white transition transform hover:scale-[1.02]
              ${type === "danger" && "bg-red-500 hover:bg-red-600"}
              ${type === "warning" && "bg-yellow-500 hover:bg-yellow-600"}
              ${type === "info" && "bg-blue-500 hover:bg-blue-600"}
              ${type === "success" && "bg-green-500 hover:bg-green-600"}
              ${loading && "opacity-50 cursor-not-allowed"}
            `}
          >
            {loading ? "جاري..." : confirmText}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}