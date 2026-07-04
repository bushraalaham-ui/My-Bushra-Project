import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts';

export function PaymentChartCard({ paymeraUrl, chartData, totalAmount }) {
  return (
    <a
      href={paymeraUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-[16px] font-bold text-[#25527E]">إحصائيات المبالغ</h3>
          <div className="flex items-center gap-2 mt-1">
            <p className="text-[14px] text-gray-700">إجمالي الحساب في العيادة :</p>
            <h4 className="text-lg font-extrabold text-[#25527E]">
              {totalAmount.toLocaleString()} ل.س
            </h4>
          </div>
        </div>
        <span className="text-md text-green-600 font-semibold bg-green-50 px-3 py-2 rounded-md">
          عرض في Paymera ↗
        </span>
      </div>

      {/* Chart */}
      <div className="h-36" dir="ltr">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorMain" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#25527E" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#25527E" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="name" hide />
            <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', fontSize: '12px' }} />
            <Area type="monotone" dataKey="value" stroke="#25527E" fill="url(#colorMain)" strokeWidth={2.5} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mt-4" dir="rtl">
        {chartData.map((item, i) => (
          <div key={i} className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded-lg">
            <span className="text-gray-700 font-bold text-[14px]">{item.name}</span>
            <span className="font-bold text-[#25527E] text-[14px]">{item.value.toLocaleString()}</span>
          </div>
        ))}
      </div>
    </a>
  );
}