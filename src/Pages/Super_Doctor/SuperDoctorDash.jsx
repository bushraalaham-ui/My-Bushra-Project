import { Link } from 'react-router-dom';
import {
  Users,
  UserCheck,
  Activity,
  TrendingUp,
  Calendar,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import { systemStats, users, patients, appointments } from '../../data/medicalCenterData';
import {PaymentAnalyticsSection} from '../Super_Doctor/PaymentAnalyticsSection'
export function SuperDoctorDash() {
  const pendingDoctors = users.filter(u => u.status === 'pending' && u.role === 'doctor');
  const activeDoctors = users.filter(u => u.status === 'active' && (u.role === 'doctor' || u.role === 'super-doctor'));

  const stats = [
    {
      title: 'إجمالي المرضى',
      value: systemStats.totalPatients.toLocaleString(),
      change: '+12.5%',
      isPositive: true,
      icon: Users,
      color: '#25527E',
      bgColor: '#F0F7FF',
      link: '/my-patients',
    },
    {
      title: 'الأطباء النشطون',
      value: systemStats.activeDoctors,
      change: '+3',
      isPositive: true,
      icon: Activity,
      color: '#059669',
      bgColor: '#ECFDF5',
      link: '/account-management',
    },
    {
      title: 'مواعيد اليوم',
      value: systemStats.todayAppointments,
      change: '-8.2%',
      isPositive: false,
      icon: Calendar,
      color: '#D97706',
      bgColor: '#FFFBEB',
      link: '/appointments',
    },
    {
      title: 'الإيرادات الشهرية',
      value: `$${(systemStats.monthlyRevenue).toLocaleString()}`,
      change: '+18.4%',
      isPositive: true,
      icon: DollarSign,
      color: '#7C3AED',
      bgColor: '#F5F3FF',
      link: '/financial-reports',
    },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 ">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link
              key={stat.title}
              to={stat.link}
              className="bg-white rounded-[1.5rem] p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 group relative overflow-hidden"
            >
              <div className="flex items-start justify-between mb-4">
                <div 
                  className="w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 duration-300"
                  style={{ backgroundColor: stat.bgColor }}
                >
                  <Icon className="w-7 h-7" style={{ color: stat.color }} />
                </div>
                <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-black ${
                  stat.isPositive ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                }`}>
                  {stat.isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {stat.change}
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-bold text-gray-400 uppercase tracking-tight">{stat.title}</p>
                <h3 className="text-3xl font-[900] text-[#25527E]">{stat.value}</h3>
              </div>
              <div className="absolute bottom-0 left-0 h-1 transition-all duration-300 group-hover:w-full w-0" style={{ backgroundColor: stat.color }} />
            </Link>
          );
        })}
      </div>

      {/* استخدام المكون المفصول هنا */}
      <PaymentAnalyticsSection />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pending Approvals Section */}
        <div className="lg:col-span-2 bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-blue-600" />
              <h2 className="text-lg font-semibold text-gray-800">طلبات الموافقة المعلقة</h2>
            </div>
            <Link to="/doctor-management" className="text-sm font-medium text-blue-600">عرض الكل</Link>
          </div>

          {pendingDoctors.length > 0 ? (
            <div className="space-y-3">
              {pendingDoctors.map((doctor) => (
                <div key={doctor.id} className="flex items-center gap-4 p-4 rounded-lg border border-gray-200">
                  <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
                    {doctor.name.split(' ')[0][0]}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">{doctor.name}</h3>
                    <p className="text-sm text-gray-600">{doctor.specialty}</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-3 py-1.5 bg-green-600 text-white rounded-lg text-sm">قبول</button>
                    <button className="px-3 py-1.5 bg-red-600 text-white rounded-lg text-sm">رفض</button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500"><p>لا توجد طلبات معلقة</p></div>
          )}
        </div>

        {/* System Activity Section */}
        <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Activity className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-800">نشاط النظام</h2>
          </div>
          <div className="space-y-3">
            <StatCard label="جلسات علاجية" value={systemStats.completedSessions} sub="إجمالي الجلسات" color="#E8F4F8" />
            <StatCard label="معدل الحضور" value="92%" sub="التزام المرضى" color="#D1FAE5" />
            <StatCard label="متوسط الانتظار" value="15 دقيقة" sub="وقت الانتظار" color="#FEF3C7" />
          </div>
        </div>
      </div>

      {/* Doctors Performance Table */}
      <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-800">أداء الأطباء</h2>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead>
              <tr className="border-b text-gray-700">
                <th className="py-3 px-4">الطبيب</th>
                <th className="py-3 px-4">التخصص</th>
                <th className="py-3 px-4">المرضى</th>
                <th className="py-3 px-4">الحالة</th>
              </tr>
            </thead>
            <tbody>
              {activeDoctors.map((doctor) => (
                <tr key={doctor.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium">{doctor.name}</td>
                  <td className="py-3 px-4 text-gray-600">{doctor.specialty}</td>
                  <td className="py-3 px-4">{patients.filter(p => p.assignedDoctorId === doctor.id).length}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-700">نشط</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

    // مكون صغير لمساعدتنا في عرض نشاط النظام
    function StatCard({ label, value, sub, color }) {
      return (
        <div className="p-3 rounded-lg" style={{ backgroundColor: color }}>
          <div className="flex items-center justify-between mb-1">
            <p className="text-sm font-medium text-gray-800">{label}</p>
            <span className="text-sm font-bold text-blue-900">{value}</span>
          </div>
          <p className="text-xs text-gray-600">{sub}</p>
        </div>
      );
    }