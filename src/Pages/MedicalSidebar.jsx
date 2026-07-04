
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Users, Calendar, MessageSquare, Syringe,
  TrendingUp, Bell, UserCheck, FileText, DollarSign,
  Activity, LogOut, HeartPulse, Archive, ChevronLeft, ChevronRight,
  Search, Settings, HelpCircle, Moon,
  UserCircle,
  FolderOpen,
  FlaskConical
} from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Swal from 'sweetalert2';
import { clearAuthStorage, getStoredUser } from "../shared/utils/authStorage";

const superDoctorMenu = [
  { path: '/super-dashboard', icon: LayoutDashboard, label: 'لوحة التحكم', hasSub: true },
  { path: '/my-patients', icon: Users, label: 'مرضائي', hasSub: true },
  { path: '/appointments', icon: Calendar, label: 'المواعيد', hasSub: true },
  { path: '/consultations', icon: MessageSquare, label: 'الاستشارات' },
  { path: '/protocols', icon: Syringe, label: 'البروتوكولات' },
  { path: '/alerts', icon: Bell, label: 'التنبيهات' },
  { path: '/account-management', icon: UserCheck, label: 'إدارة الحسابات' },
  { path: '/doctor-management', icon: Activity, label: 'إدارة الأطباء' },
  { path: '/case-management', icon: FileText, label: 'إدارة الحالات' },
  { path: '/healthTipsManager', icon: HeartPulse, label: 'النصائح والدعم النفسي' },
];

const secretaryMenu = [
  { path: '/secretary-dashboard', icon: LayoutDashboard, label: 'لوحة التحكم', hasSub: true },
  { path: '/appointment-requests', icon: Calendar, label: ' المواعيد' },
  { path: '/patient-registration', icon: Users, label: 'إدارة المرضى' },
   { path: '/medical-records', icon: FolderOpen, label: "السجلات الطبية" },

  { path: '/medical-tests', icon: FlaskConical, label: "التحاليل الطبية" },
  { path: '/payments', icon: DollarSign, label: ' المدفوعات' },
  
  { path: '/doctor-schedule', icon: Activity, label: 'جداول الأطباء' },

  { path: '/profile', icon: UserCircle, label: "الملف الشخصي" },
];

const doctorMenu = [
  { path: '/doctor-dashboard', icon: LayoutDashboard, label: 'لوحة التحكم', hasSub: true },
  { path: '/my-patients', icon: Users, label: 'مرضائي' },
  { path: '/appointments', icon: Calendar, label: 'المواعيد' },
  { path: '/consultations', icon: MessageSquare, label: 'الاستشارات' },
  { path: '/protocols', icon: Syringe, label: 'البروتوكولات' },
  { path: '/analytics', icon: TrendingUp, label: 'التحليلات الطبية' },
  { path: '/alerts', icon: Bell, label: 'التنبيهات' },
  { path: '/archive-management', icon: Archive, label: 'أرشفة الحالات' },
];

export function MedicalSidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = getStoredUser() || {};
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const textVariants = {
    open: { opacity: 1, x: 0, display: "block", transition: { delay: 0.2 } },
    closed: { opacity: 0, x: -10, transitionEnd: { display: "none" } }
  };

  const handleLogout = (e) => {
    if (e) e.preventDefault();
    Swal.fire({
      title: '<span style="font-family: Cairo; font-weight: 900;">تسجيل الخروج</span>',
      html: '<p style="font-family: Cairo; font-weight: 700;">هل أنت متأكد من المغادرة؟</p>',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#25527E',
      cancelButtonColor: '#d33',
      confirmButtonText: 'نعم',
      cancelButtonText: 'إلغاء',
      reverseButtons: true,
      borderRadius: '1.5rem',
    }).then((result) => {
      if (result.isConfirmed) {
        clearAuthStorage();
        navigate('/login');
      }
    });
  };

  const MENU_BY_ROLE = {
    super_doctor: superDoctorMenu,
    secretary: secretaryMenu,
    doctor: doctorMenu,
  };
  const menuItems = MENU_BY_ROLE[user?.role] ?? doctorMenu;

  return (
    <motion.div
      dir="rtl"
      animate={{ width: isCollapsed ? 96 : 288 }}
      className="h-screen flex flex-col bg-white border-l border-gray-100 shadow-xl font-['Cairo'] relative"
      style={{ overflow: 'visible' }}
    >
      {/* زر التصغير */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -left-3 top-20 z-50 bg-white border border-gray-200 text-[#25527E] shadow-md rounded-full p-2 hover:scale-110 transition-all"
      >
        {isCollapsed ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
      </button>

      {/* HEADER */}
      <div className="p-6 pb-4">
        <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-4'}`}>
          <motion.div
            layout
            className={`${isCollapsed ? 'w-16 h-16' : 'w-15 h-15'} rounded-full bg-white flex items-center justify-center shadow-sm border border-gray-100 overflow-hidden shrink-0`}
          >
            <img src="/logo.png" className="w-full h-full object-cover" alt="Logo" />
          </motion.div>

          <AnimatePresence>
            {!isCollapsed && (
              <motion.div
                initial="closed"
                animate="open"
                exit="closed"
                variants={textVariants}
                className="text-right whitespace-nowrap"
              >
                <h1 className="font-[900] text-[#25527E] text-3xl leading-tight">عيادة الرواد</h1>
                <p className="text-[11px] font-extrabold text-[#4A7299] tracking-[0.15em] uppercase opacity-80">Consulting Clinic</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* SEARCH */}
      <div className="px-4 mb-4">
        <div className={`flex items-center bg-gray-50 border border-gray-100 rounded-lg px-3 py-2 ${isCollapsed ? 'justify-center' : ''}`}>
          <Search size={18} className="text-gray-400 shrink-0" />
          {!isCollapsed && (
            <motion.input
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              type="text"
              placeholder="بحث..."
              className="bg-transparent outline-none text-sm w-full text-right mr-2 font-bold whitespace-nowrap text-[#25527E] placeholder:text-gray-400"
            />
          )}
        </div>
      </div>

      <nav className="flex-1 px-4 overflow-y-auto custom-scrollbar overflow-x-visible">
        <ul className="space-y-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname.startsWith(item.path);
            return (
              <li key={item.path} className="relative group/item">
                <Link
                  to={item.path}
                  className={`flex items-center ${isCollapsed ? 'justify-center' : 'gap-4'} px-5 py-3 rounded-xl transition-all duration-300 relative ${isActive ? 'bg-[#d9e7f7] text-[#25527E]' : 'text-[#25527E] hover:bg-gray-50/80'}`}
                >
                  {isActive && !isCollapsed && (
                    <motion.div layoutId="activeLine" className="absolute right-0 w-1 h-6 bg-[#25527E] rounded-l-full" />
                  )}
                  <Icon className={`shrink-0 transition-all duration-300 ${isCollapsed ? 'w-6 h-6' : 'w-5 h-5'} ${isActive ? 'text-[#25527E]' : 'text-[#25527E] opacity-70 group-hover:opacity-100'}`} />

                  {!isCollapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="text-[15px] font-[800] whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </Link>

                {isCollapsed && (
                  <div className="absolute right-[110%] top-1/2 -translate-y-1/2 flex items-center opacity-0 group-hover/item:opacity-100 pointer-events-none transition-all duration-200 z-[100]">
                    <div className="w-0 h-0 border-y-[6px] border-y-transparent border-l-[8px] border-l-[#25527E] translate-x-1"></div>
                    <div className="bg-[#25527E] text-white px-3 py-1.5 rounded-lg shadow-xl shadow-black/20">
                      <span className="text-[13px] font-bold whitespace-nowrap px-1">
                        {item.label}
                      </span>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        <div className="my-4 border-t border-gray-100"></div>

        {/* Help Center */}
        <div className="relative group/item">
          <NavItem icon={HelpCircle} label="مركز المساعدة" isCollapsed={isCollapsed} />
          {isCollapsed && <Tooltip label="مركز المساعدة" />}
        </div>

        {/* Settings */}
        <Link to="/center-settings" className="block decoration-none">
          <div className="relative group/item">
            <NavItem icon={Settings} label="الإعدادات" isCollapsed={isCollapsed} />
            {isCollapsed && <Tooltip label="الإعدادات" />}
          </div>
        </Link>

        {/* Dark Mode Toggle */}
        <div
          onClick={() => setDarkMode(!darkMode)}
          className="relative group/item"
        >
          <div className={`flex items-center px-5 py-3 rounded-xl cursor-pointer ${isCollapsed ? 'justify-center' : 'justify-between'} text-[#25527E] hover:bg-gray-50 transition-all`}>
            <div className="flex items-center gap-3">
              <Moon size={20} className="shrink-0" />
              {!isCollapsed && (
                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-bold whitespace-nowrap">الوضع الليلي</motion.span>
              )}
            </div>

            {!isCollapsed && (
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className={`w-10 h-5 rounded-full relative transition-colors ${darkMode ? 'bg-[#25527E]' : 'bg-gray-200'}`}>
                <motion.div
                  animate={{ x: darkMode ? -20 : 0 }}
                  className="absolute top-1 right-1 w-3 h-3 bg-white rounded-full shadow-sm"
                />
              </motion.div>
            )}
          </div>
          {isCollapsed && <Tooltip label="الوضع الليلي" />}
        </div>

        {/* Logout Button */}
        <button onClick={handleLogout} className="w-full relative group/item">
          <NavItem icon={LogOut} label="تسجيل الخروج" isCollapsed={isCollapsed} isLogout />
          {isCollapsed && <Tooltip label="تسجيل الخروج" isLogout />}
        </button>
      </nav>
    </motion.div>
  );
}

function Tooltip({ label, isLogout }) {
  return (
    <div className="absolute right-[110%] top-1/2 -translate-y-1/2 flex items-center opacity-0 group-hover/item:opacity-100 pointer-events-none transition-all duration-200 z-[100]">
      <div className={`w-0 h-0 border-y-[6px] border-y-transparent border-l-[8px] ${isLogout ? 'border-l-red-500' : 'border-l-[#25527E]'} translate-x-1`}></div>
      <div className={`${isLogout ? 'bg-red-500' : 'bg-[#25527E]'} text-white px-3 py-1.5 rounded-lg shadow-xl shadow-black/20`}>
        <span className="text-[13px] font-bold whitespace-nowrap px-1">{label}</span>
      </div>
    </div>
  );
}

function NavItem({ icon: Icon, label, isCollapsed, isLogout }) {
  return (
    <div className={`flex items-center gap-3 px-5 py-3 rounded-xl transition-all cursor-pointer group
      ${isLogout ? 'text-red-500 hover:bg-red-50' : 'text-[#25527E] hover:bg-gray-50'}
      ${isCollapsed ? 'justify-center' : ''}`}>
      <Icon size={20} className="shrink-0" />
      {!isCollapsed && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-[15px] font-[800] whitespace-nowrap"
        >
          {label}
        </motion.span>
      )}
    </div>
  );
}