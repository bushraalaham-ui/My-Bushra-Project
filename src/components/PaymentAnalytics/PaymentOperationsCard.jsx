// import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

// const COLORS = ['#1D9E75', '#EF9F27', '#E24B4A', '#6B7280'];

// export function PaymentOperationsCard({ chartData, counts }) {
//   return (
//     <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
//       {/* Header */}
//       <div className="flex items-center justify-between mb-4">
//         <h3 className="text-[16px] font-bold text-[#25527E]">عدد العمليات</h3>
//       </div>

//       {/* Chart */}
//       <div className="h-28 mb-4" dir="ltr">
//         <ResponsiveContainer width="100%" height="100%">
//           <BarChart data={chartData}>
//             <XAxis dataKey="name" hide />
//             <Tooltip />
//             <Bar dataKey="value" radius={[6, 6, 0, 0]}>
//               {chartData.map((_, index) => (
//                 <Cell key={index} fill={COLORS[index]} />
//               ))}
//             </Bar>
//           </BarChart>
//         </ResponsiveContainer>
//       </div>

//       {/* Status */}
//       <div className="grid grid-cols-2 gap-3" dir="rtl">
//         <StatusBox label="المقبولة" value={counts.accepted} color="green" />
//         <StatusBox label="المعلقة" value={counts.pending} color="orange" />
//         <StatusBox label="الملغية" value={counts.canceled} color="red" />
//         <StatusBox label="الفاشلة" value={counts.failed} color="gray" />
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

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Text } from 'recharts';
const COLORS = ['#1D9E75', '#EF9F27', '#E24B4A', '#6B7280'];
export function PaymentOperationsCard({ chartData, counts }) {
  const totalOperations = Object.values(counts).reduce((a, b) => a + b, 0);

  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm h-full flex flex-col items-center">
      <div className="text-center mb-2">
        <h3 className="text-[16px] font-bold text-[#25527E]">عدد العمليات</h3>
      </div>

      <div className="relative w-full h-48" dir="ltr">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={65} 
              outerRadius={85}
              paddingAngle={5}
              dataKey="value"
            >
              {chartData.map((_, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} stroke="none" />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
        
        {/* المجموع الكلي في منتصف الدائرة تماماً */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-2xl font-black text-[#25527E] leading-none">{totalOperations}</span>
          <span className="text-[11px] font-medium text-gray-400 mt-1 uppercase tracking-wider">عملية</span>
        </div>
      </div>

      <div className="w-full mt-6 grid grid-cols-4 gap-x-6 gap-y-4" dir="rtl">
        <StatusItem label="المقبولة" value={counts.accepted} color="#1D9E75" />
        <StatusItem label="المعلقة" value={counts.pending} color="#EF9F27" />
        <StatusItem label="الملغية" value={counts.canceled} color="#6B7280" />
        <StatusItem label="الفاشلة" value={counts.failed} color="#E24B4A" />
      </div>
    </div>
  );
}

function StatusItem({ label, value, color }) {
  return (
    <div className="flex flex-col items-start gap-1">
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }}></div>
        <span className="text-[16px] font-bold text-gray-500 ">{label}</span>
      </div>
      <span className="text-[18px] font-bold text-[#25527E] pr-4">{value}</span>
    </div>
  );
}