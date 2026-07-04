// import {
//   AreaChart,
//   Area,
//   BarChart,
//   Bar,
//   XAxis,
//   Tooltip,
//   ResponsiveContainer,
//   Cell
// } from 'recharts';
// import { usePaymentDashboard } from '../../hooks/SuperDoctor/useSuperDoctor';
// export function PaymentAnalyticsSection() {
// const { paymeraUrl, chartData, totalAmount, counts, isLoading, isError } = usePaymentDashboard();
//   const COLORS = ['#1D9E75', '#EF9F27', '#E24B4A', '#6B7280'];
//   if (isLoading) return (
//     <div className="h-48 flex items-center justify-center bg-white rounded-2xl animate-pulse">
//       <span className="text-gray-400 text-sm font-medium">
//         جاري جلب إحصائيات الدفع...
//       </span>
//     </div>
//   );
//   if (isError) {
//   return (
//     <div className="bg-white rounded-2xl p-5 text-center text-red-500 text-sm">
//       فشل تحميل البيانات
//     </div>
//   );
// }

//   return (
//     <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
//       {/* كرت الإحصائيات */}
//       <a
//         href={paymeraUrl}
//         target="_blank"
//         rel="noopener noreferrer"
//         className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all"
//       >
//         {/* Header */}
//         <div className="flex items-start justify-between mb-4">
//           <div>
//             <h3 className="text-[16px] font-bold text-[#25527E]">
//               إحصائيات المبالغ
//             </h3>

//             <div className="flex items-center gap-2 mt-1">
//               <p className="text-[14px] text-gray-700">
//                 إجمالي الحساب في العيادة :
//               </p>

//               <h4 className="text-lg font-extrabold text-[#25527E]">
//                 {totalAmount.toLocaleString()} ل.س
//               </h4>
//             </div>
//           </div>
//       <span className="text-xs text-green-600 font-semibold bg-green-50 px-2 py-1 rounded-md">   
//           عرض في  Paymera ↗
//           </span>
//         </div>

//         {/* Chart */}
//         <div className="h-36" dir="ltr">
//           <ResponsiveContainer width="100%" height="100%">
//             <AreaChart data={chartData}>
//               <defs>
//                 <linearGradient id="colorMain" x1="0" y1="0" x2="0" y2="1">
//                   <stop offset="0%" stopColor="#25527E" stopOpacity={0.25} />
//                   <stop offset="100%" stopColor="#25527E" stopOpacity={0} />
//                 </linearGradient>
//               </defs>
//               <XAxis dataKey="name" hide />
//               <Tooltip
//                 contentStyle={{
//                   borderRadius: '10px',
//                   border: 'none',
//                   fontSize: '12px'
//                 }}
//               />

//               <Area
//                 type="monotone"
//                 dataKey="value"
//                 stroke="#25527E"
//                 fill="url(#colorMain)"
//                 strokeWidth={2.5}
//               />
//             </AreaChart>
//           </ResponsiveContainer>
//         </div>

//         {/* Stats */}
//         <div className="grid grid-cols-2 gap-3 mt-4" dir="rtl">
//           {chartData.map((item, i) => (
//             <div
//               key={i}
//               className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded-lg"
//             >
//               <span className="text-gray-700 text-[14px]">
//                 {item.name}
//               </span>

//               <span className="font-bold text-[#25527E] text-[14px]">
//                 {item.value.toLocaleString()}
//               </span>
//             </div>
//           ))}
//         </div>
//       </a>

//       {/*  كرت العمليات */}
//       <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
//         {/* Header */}
//         <div className="flex items-center justify-between mb-4">
//           <h3 className="text-[16px] font-bold text-[#25527E]">
//             عدد العمليات
//           </h3>
//         </div>
//         {/* Chart */}
//         <div className="h-28 mb-4" dir="ltr">
//           <ResponsiveContainer width="100%" height="100%">
//             <BarChart data={chartData}>
//               <XAxis dataKey="name" hide />
//               <Tooltip />

//               <Bar dataKey="value" radius={[6, 6, 0, 0]}>
//                 {chartData.map((_, index) => (
//                   <Cell key={index} fill={COLORS[index]} />
//                 ))}
//               </Bar>
//             </BarChart>
//           </ResponsiveContainer>
//         </div>
//         {/* Status */}
//         <div className="grid grid-cols-2 gap-3" dir="rtl">
//           <StatusBox label="المقبولة" value={counts.accepted} color="green" />
//           <StatusBox label="المعلقة" value={counts.pending} color="orange" />
//           <StatusBox label="الملغية" value={counts.canceled} color="red" />
//           <StatusBox label="الفاشلة" value={counts.failed} color="gray" />
//         </div>
//       </div>
//     </div>
//   );
// }

// function StatusBox({ label, value, color }) {
//   const themes = {
//     green: "bg-[#ECFDF5] border-[#D1FAE5] text-[#065F46] ",
//     orange: "bg-[#FFFBEB] border-[#FEF3C7] text-[#92400E]",
//     red: "bg-[#FEF2F2] border-[#FEE2E2] text-[#991B1B]",
//     gray: "bg-gray-50 border-gray-100 text-gray-700"
//   };

//   return (
//     <div className={`p-3 rounded-xl border ${themes[color]} hover:scale-[1.01] transition`}>
//       <p className="text-[13px] font-semibold opacity-80">
//         {label}
//       </p>
//       <h4 className="text-lg font-extrabold mt-1 text-[#25527E]">
//         {value}
//       </h4>
//     </div>
//   );
// }



import { usePaymentDashboard } from '../../hooks/SuperDoctor/useSuperDoctor';
import { PaymentChartCard } from '../../components/PaymentAnalytics/PaymentChartCard';
import { PaymentOperationsCard } from '../../components/PaymentAnalytics/PaymentOperationsCard'; 
export function PaymentAnalyticsSection() {
  const { paymeraUrl, chartData, totalAmount, counts, isLoading, isError } = usePaymentDashboard();

  if (isLoading) return (
    <div className="h-48 flex items-center justify-center bg-white rounded-2xl animate-pulse">
      <span className="text-gray-400 text-sm font-medium">جاري جلب إحصائيات الدفع...</span>
    </div>
  );

  if (isError) return (
    <div className="bg-white rounded-2xl p-5 text-center text-red-500 text-sm">
      فشل تحميل البيانات
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <PaymentChartCard
        paymeraUrl={paymeraUrl}
        chartData={chartData}
        totalAmount={totalAmount}
      />
      <PaymentOperationsCard
        chartData={chartData}
        counts={counts}
      />
    </div>
  );
}