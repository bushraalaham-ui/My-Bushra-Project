import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Settings, LogOut, Activity, X, Camera } from 'lucide-react';
import { useProfile } from '../hooks/useProfile';
import { useProfileForm } from '../hooks/useProfileForm'; // تأكد من المسار الصحيح
import { getStoredUser } from '../shared/utils/authStorage';

const getRoleDisplay = (role) => {
  switch (role) {
    case 'super_doctor': return 'المدير العام للمركز';
    case 'secretary': return 'إدارة قسم الاستقبال';
    case 'doctor': return 'الطبيب المختص';
    default: return 'طاقم العيادة الطبي';
  }
};

export function UserProfileDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [isProfileDialogOpen, setIsProfileDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  
  const fileInputRef = useRef(null);
  const dropdownRef = useRef(null);

  // 1. استخدام هوك البيانات (React Query)
  const { profile, isLoading, updateProfile, isUpdating } = useProfile();
  const storedUser = getStoredUser();
  const userData = profile?.data || storedUser;

  // 2. استخدام هوك الفورم وتمرير بيانات المستخدم له
  const { 
    formData, 
    handleChange, 
    handleImageChange, 
    previewImage, 
    selectedImage, 
    buildPayload, 
    resetForm 
  } = useProfileForm(userData);

  // إغلاق القائمة عند النقر خارجها
  useEffect(() => {
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const displayName =
    userData?.role === 'doctor' || userData?.role === 'super_doctor'
      ? `د. ${userData?.name || 'مستخدم'}`
      : userData?.name || 'مستخدم';

  const onImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) handleImageChange(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = buildPayload(userData?.role);

    updateProfile(payload, {
      onSuccess: () => {
        setIsEditDialogOpen(false);
        resetForm();
      }
    });
  };

  // مكوّن مشترك لهيدر النوافذ المنبثقة
  const DialogHeader = ({ title, onClose }) => (
    <div className="flex items-center justify-between p-4 border-b border-gray-100">
      <button
        onClick={onClose}
        className="p-1.5 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-600 transition-colors"
      >
        <X size={18} />
      </button>
      <h2 className="text-base font-bold text-[#25527E]">{title}</h2>
      <div className="w-8" />
    </div>
  );

  // مكوّن مشترك لعرض صورة الملف الشخصي
  const ProfileAvatar = ({ size = 'lg', src, editable = false }) => {
    const sizeClasses = size === 'lg' ? 'w-24 h-24' : 'w-16 h-16';
    return (
      <div className={`relative ${sizeClasses} mx-auto`}>
        <img
          src={src || "/DNA.png"}
          alt="Profile"
          className={`${sizeClasses} rounded-full object-cover border-4 border-white shadow-md`}
        />
        {editable && (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="absolute -bottom-1 -right-1 w-8 h-8 bg-[#25527E] rounded-full flex items-center justify-center hover:bg-[#1d4266] transition-colors shadow-sm border-2 border-white"
          >
            <Camera size={13} color="white" />
          </button>
        )}
      </div>
    );
  };

  const ProfileRow = ({ label, value, valueClass = '' }) => (
    <div className="flex items-center justify-between py-2.5 border-b border-gray-100 last:border-0">
      <span className={`text-sm font-semibold text-gray-800 ${valueClass}`}>{value}</span>
      <span className="text-xs text-gray-400 font-medium">{label}</span>
    </div>
  );

  return (
    <>
      {/* ===== زر القائمة ===== */}
      <div className="relative" ref={dropdownRef}>
        <div
          className="flex items-center gap-4 group cursor-pointer border-r border-gray-100 pr-6"
          onClick={() => setIsOpen(!isOpen)}
        >
          <div className="flex flex-col items-end text-right leading-tight">
            <div className="flex items-center gap-2">
              <ChevronDown
                size={14}
                className={`text-gray-300 transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#25527E]' : ''} order-2`}
              />
              <span className="text-[18px] font-[900] text-[#25527E] order-1">{displayName}</span>
            </div>
            <span className="text-[11px] font-bold text-[#4A7299] opacity-70 mt-1 bg-[#F0F7FF] px-2 py-0.5 rounded-md">
              {getRoleDisplay(userData?.role)}
            </span>
          </div>

          <div className="relative">
            <div className={`w-14 h-14 rounded-full p-[3px] bg-gradient-to-br transition-all duration-500 ${isOpen ? 'from-[#25527E] to-[#4A7299]' : 'from-gray-100 to-gray-200'}`}>
              <div className="w-full h-full bg-white rounded-full overflow-hidden border-2 border-white">
                <img
                  src={userData?.profile_image || userData?.avatar || "/DNA.png"}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-[3px] border-white rounded-full" />
          </div>
        </div>

        {/* ===== القائمة المنسدلة ===== */}
        {isOpen && (
          <div className="absolute left-0 mt-3 w-64 bg-white rounded-xl shadow-lg border border-gray-100 z-50 overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-4 flex items-center justify-end gap-3 text-right border-b border-gray-100">
              <div className="flex-1">
                <p className="text-sm font-bold text-gray-800">{userData?.name || 'الاسم غير متوفر'}</p>
                <p className="text-xs text-gray-400 mt-0.5">{userData?.email}</p>
              </div>
              <img
                src={userData?.profile_image || userData?.avatar || "/DNA.png"}
                className="w-10 h-10 rounded-full object-cover"
                alt="User"
              />
            </div>

            <div className="py-2">
              <button
                onClick={() => { setIsProfileDialogOpen(true); setIsOpen(false); }}
                className="w-full block text-right px-4 py-2.5 text-[13px] font-semibold text-gray-600 hover:bg-gray-50 hover:text-[#25527E] transition-colors"
              >
                الملف الشخصي
              </button>
              <button
                onClick={() => { setIsEditDialogOpen(true); setIsOpen(false); }}
                className="w-full block text-right px-4 py-2.5 text-[13px] font-semibold text-gray-600 hover:bg-gray-50 hover:text-[#25527E] transition-colors"
              >
                تعديل البيانات
              </button>
            </div>

            <div className="h-px bg-gray-100" />
            <div className="py-2">
              <button className="w-full flex items-center justify-end gap-3 px-4 py-2.5 text-[13px] font-semibold text-gray-600 hover:bg-gray-50 hover:text-[#25527E] transition-colors">
                <span>إعدادات الحساب</span>
                <Settings size={16} className="text-gray-400" />
              </button>
            </div>

            <div className="h-px bg-gray-100" />
            <div className="py-2">
              <button className="w-full flex items-center justify-end gap-3 px-4 py-2.5 text-[13px] font-semibold text-red-500 hover:bg-red-50 transition-colors">
                <span>تسجيل الخروج</span>
                <LogOut size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 1. نافذة عرض الملف الشخصي */}
      {isProfileDialogOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-md mx-4 shadow-2xl overflow-hidden text-right animate-in zoom-in-95 duration-200">
            <DialogHeader
              title="الملف الشخصي"
              onClose={() => setIsProfileDialogOpen(false)}
            />
            <div className="p-6">
              {isLoading ? (
                <div className="text-center text-gray-400 py-8 font-semibold text-sm">جاري تحميل البيانات...</div>
              ) : (
                <div className="space-y-5">
                  <div className="flex flex-col items-center gap-2 pb-5 border-b border-gray-100">
                    <ProfileAvatar
                      size="lg"
                      src={userData?.profile_image || userData?.avatar}
                    />
                    <p className="text-base font-bold text-gray-800 mt-1">{userData?.name}</p>
                    <span className="text-xs font-semibold text-[#4A7299] bg-[#F0F7FF] px-3 py-1 rounded-full">
                      {getRoleDisplay(userData?.role)}
                    </span>
                  </div>

                  <div className="bg-gray-50 rounded-xl px-4 py-1">
                    <ProfileRow label="البريد الإلكتروني" value={userData?.email} />
                    <ProfileRow
                      label="الحالة"
                      value={userData?.status === 'approved' ? 'مفعل وموثق' : userData?.status}
                      valueClass={userData?.status === 'approved' ? 'text-green-600' : 'text-yellow-600'}
                    />
                    {userData?.phone && <ProfileRow label="رقم الهاتف" value={userData.phone} />}
                    {(userData?.role === 'doctor' || userData?.role === 'super_doctor') && userData?.specialization && (
                      <ProfileRow label="التخصص" value={userData.specialization} />
                    )}
                  </div>

                  <button
                    onClick={() => { setIsProfileDialogOpen(false); setIsEditDialogOpen(true); }}
                    className="w-full bg-[#25527E] text-white py-2.5 rounded-xl text-sm font-bold hover:bg-[#1d4266] transition-colors"
                  >
                    تعديل البيانات
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 2. نافذة تعديل البيانات */}
      {isEditDialogOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-lg mx-4 shadow-2xl overflow-hidden text-right animate-in zoom-in-95 duration-200">
            <DialogHeader
              title="تعديل البيانات"
              onClose={() => { setIsEditDialogOpen(false); resetForm(); }}
            />

            <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
              <div className="flex flex-col items-center gap-2 pb-5 border-b border-gray-100">
                <ProfileAvatar
                  size="lg"
                  src={previewImage || userData?.profile_image || userData?.avatar}
                  editable
                />
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={onImageSelect}
                  className="hidden"
                />
                <p className="text-xs text-gray-400 font-medium">
                  {selectedImage ? selectedImage.name : 'اضغط على الأيقونة لتغيير الصورة'}
                </p>
              </div>

              <div>
                <p className="text-xs font-bold text-gray-400 mb-3 tracking-wide">المعلومات الأساسية</p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5">رقم الهاتف</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#25527E] focus:bg-white text-right transition-colors"
                      placeholder="09xxxxxxxx"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5">الجنس</label>
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#25527E] focus:bg-white text-right transition-colors"
                      required
                    >
                      <option value="male">ذكر</option>
                      <option value="female">أنثى</option>
                    </select>
                  </div>
                </div>
              </div>

              {userData?.role === 'secretary' && (
                <div>
                  <p className="text-xs font-bold text-gray-400 mb-3 tracking-wide">بيانات العمل</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1.5">فترة المناوبة</label>
                      <select
                        name="work_shift"
                        value={formData.work_shift}
                        onChange={handleChange}
                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#25527E] focus:bg-white text-right transition-colors"
                      >
                        <option value="morning">صباحي</option>
                        <option value="evening">مسائي</option>
                        <option value="night">ليلي</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1.5">تاريخ التعيين</label>
                      <input
                        type="date"
                        name="hire_date"
                        value={formData.hire_date}
                        onChange={handleChange}
                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#25527E] focus:bg-white text-right transition-colors"
                        required
                      />
                    </div>
                  </div>
                </div>
              )}

              {(userData?.role === 'doctor' || userData?.role === 'super_doctor') && (
                <div className="space-y-4">
                  <p className="text-xs font-bold text-gray-400 tracking-wide">البيانات المهنية</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1.5">التخصص</label>
                      <input
                        type="text"
                        name="specialization"
                        value={formData.specialization}
                        onChange={handleChange}
                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#25527E] focus:bg-white text-right transition-colors"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1.5">سنوات الخبرة</label>
                      <input
                        type="number"
                        name="years_of_experience"
                        value={formData.years_of_experience}
                        onChange={handleChange}
                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#25527E] focus:bg-white text-right transition-colors"
                        min="0"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5">القسم</label>
                    <input
                      type="text"
                      name="department"
                      value={formData.department}
                      onChange={handleChange}
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#25527E] focus:bg-white text-right transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5">نبذة تعريفية</label>
                    <textarea
                      name="bio"
                      value={formData.bio}
                      onChange={handleChange}
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#25527E] focus:bg-white text-right transition-colors min-h-[90px] resize-none"
                      required
                    />
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => { setIsEditDialogOpen(false); resetForm(); }}
                  className="px-5 py-2.5 rounded-xl text-sm font-bold text-gray-500 hover:bg-gray-100 transition-colors border border-gray-200"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  disabled={isUpdating}
                  className="flex-1 bg-[#25527E] text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-[#1d4266] transition-colors disabled:opacity-50"
                >
                  {isUpdating ? 'جاري الحفظ...' : 'حفظ التغييرات'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}