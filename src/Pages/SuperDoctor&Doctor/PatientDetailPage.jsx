import React, { useState, useEffect } from 'react';
import { 
  User, 
  Calendar, 
  FileText, 
  Clipboard, 
  Plus, 
  Edit2, 
  Printer, 
  QrCode, 
  Save, 
  X, 
  History, 
  Stethoscope, 
  Pill,
  ArrowRight,
  MoreVertical,
  Download
} from 'lucide-react';

export function PatientDetail() {
  // الحالة العامة للمريض (بيانات تجريبية)
  const [patient, setPatient] = useState({
    id: "#000123",
    name: "دانا محمد",
    email: "Dana1111@gmail.com",
    phone: "0995962313",
    dob: "1994-07-23",
    address: "دمشق، حي الشعلان، بناية 67",
    gender: "أنثى",
    bloodType: "A+",
    registrationDate: "2023-05-25",
    history: "ربو شعبي، حساسية من المكسرات واللقاح",
    diagnosis: "التهاب جيوب أنفية حاد يحتاج متابعة دورية",
    currentMedications: ["بخاخ فنتولين عند اللزوم", "كلاريتين 10ملغ"]
  });

  // حالة الجلسات العلاجية
  const [sessions, setSessions] = useState([
    { id: 1, date: "2024-05-10", type: "معاينة دورية", dosage: "لا يوجد", notes: "استقرار في الحالة مع تحسن في التنفس" },
    { id: 2, date: "2024-04-15", type: "جلسة رذاذ", dosage: "5 مل سالبيوتامول", notes: "تمت الجلسة بنجاح ولوحظ انخفاض في الصفير" }
  ]);

  const [isEditing, setIsEditing] = useState(false);
  const [showAddSession, setShowAddSession] = useState(false);
  const [newSession, setNewSession] = useState({ date: new Date().toISOString().split('T')[0], type: '', dosage: '', notes: '' });

  // وظيفة حفظ التعديلات على السجل
  const handleSaveProfile = () => {
    setIsEditing(false);
    // هنا يمكن إضافة كود الحفظ في قاعدة البيانات لاحقاً
  };

  // وظيفة إضافة جلسة جديدة
  const handleAddSession = (e) => {
    e.preventDefault();
    setSessions([{ id: Date.now(), ...newSession }, ...sessions]);
    setShowAddSession(false);
    setNewSession({ date: new Date().toISOString().split('T')[0], type: '', dosage: '', notes: '' });
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-10" dir="rtl">
      {/* Header / Top Navigation */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
            <User size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800">سجل المريض الطبي</h1>
            <p className="text-sm text-slate-500">عرض وإدارة تفاصيل المريض</p>
          </div>
        </div>

        <div className="flex gap-2">
          <button 
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors text-sm font-medium"
          >
            <Printer size={18} />
            طباعة السجل
          </button>
          {!isEditing ? (
            <button 
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors text-sm font-medium shadow-sm"
            >
              <Edit2 size={18} />
              تعديل السجل
            </button>
          ) : (
            <button 
              onClick={handleSaveProfile}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors text-sm font-medium shadow-sm"
            >
              <Save size={18} />
              حفظ التغييرات
            </button>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Basic Info & QR Code */}
        <div className="space-y-6">
          {/* Patient Card */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-full h-20 bg-blue-600/5"></div>
            <div className="relative z-10">
              <div className="w-24 h-24 bg-slate-200 rounded-full mx-auto mb-4 border-4 border-white shadow-md overflow-hidden">
                <img 
                  src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${patient.name}`} 
                  alt="Avatar" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h2 className="text-2xl font-bold text-slate-800">{patient.name}</h2>
              <p className="text-blue-600 font-medium mb-4">{patient.id}</p>
              
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="bg-slate-50 p-2 rounded-xl">
                  <span className="block text-slate-400">فصيلة الدم</span>
                  <span className="font-bold text-slate-700">{patient.bloodType}</span>
                </div>
                <div className="bg-slate-50 p-2 rounded-xl">
                  <span className="block text-slate-400">العمر</span>
                  <span className="font-bold text-slate-700">30 عاماً</span>
                </div>
              </div>
            </div>
          </div>

          {/* QR Code Section */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <QrCode size={20} className="text-blue-600" />
              رمز الوصول السريع
            </h3>
            <div className="bg-slate-50 p-4 rounded-2xl flex flex-col items-center">
               <div className="bg-white p-2 rounded-xl border border-slate-200 shadow-inner mb-3">
                  <div className="w-32 h-32 bg-slate-800 rounded flex items-center justify-center text-white text-xs text-center p-2 leading-tight">
                                      </div>
               </div>
               <p className="text-xs text-slate-500 text-center">امسح الكود لعرض الملف الطبي فوراً من أي جهاز مصرح له</p>
            </div>
          </div>

          {/* Files / Attachments */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">الملفات والنتائج</h3>
              <button className="text-blue-600 hover:bg-blue-50 p-1 rounded-full transition-colors">
                <Plus size={20} />
              </button>
            </div>
            <div className="space-y-3">
              {[
                { name: "تحليل دم شامل.pdf", size: "1.2 MB", date: "2024-05-01" },
                { name: "صورة أشعة صدر.jpg", size: "3.5 MB", date: "2024-04-20" }
              ].map((file, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 border border-slate-100 rounded-2xl hover:bg-slate-50 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-50 p-2 rounded-lg text-blue-600">
                      <FileText size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-700">{file.name}</p>
                      <p className="text-xs text-slate-400">{file.date} • {file.size}</p>
                    </div>
                  </div>
                  <Download size={16} className="text-slate-400 group-hover:text-blue-600" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Center/Right Column: Medical Details */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* General Information Card */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <Clipboard size={20} className="text-blue-600" />
              البيانات الطبية والمعلومات العامة
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex flex-col">
                  <span className="text-sm text-slate-400 mb-1">تاريخ الميلاد</span>
                  {isEditing ? (
                    <input 
                      type="date" 
                      className="p-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                      value={patient.dob}
                      onChange={(e) => setPatient({...patient, dob: e.target.value})}
                    />
                  ) : (
                    <span className="font-semibold">{patient.dob}</span>
                  )}
                </div>
                <div className="flex flex-col">
                  <span className="text-sm text-slate-400 mb-1">العنوان</span>
                  {isEditing ? (
                    <input 
                      type="text" 
                      className="p-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                      value={patient.address}
                      onChange={(e) => setPatient({...patient, address: e.target.value})}
                    />
                  ) : (
                    <span className="font-semibold">{patient.address}</span>
                  )}
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex flex-col">
                  <span className="text-sm text-slate-400 mb-1 flex items-center gap-1">
                    <History size={14} /> التاريخ المرضي / الحساسية
                  </span>
                  {isEditing ? (
                    <textarea 
                      rows="2"
                      className="p-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                      value={patient.history}
                      onChange={(e) => setPatient({...patient, history: e.target.value})}
                    />
                  ) : (
                    <span className="font-semibold text-red-600">{patient.history}</span>
                  )}
                </div>
                <div className="flex flex-col">
                  <span className="text-sm text-slate-400 mb-1 flex items-center gap-1">
                    <Stethoscope size={14} /> التشخيص الحالي
                  </span>
                  {isEditing ? (
                    <textarea 
                      rows="2"
                      className="p-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                      value={patient.diagnosis}
                      onChange={(e) => setPatient({...patient, diagnosis: e.target.value})}
                    />
                  ) : (
                    <span className="font-semibold text-slate-700">{patient.diagnosis}</span>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-100">
              <span className="text-sm text-slate-400 mb-2 block flex items-center gap-1">
                <Pill size={14} /> الأدوية الموصوفة حالياً
              </span>
              <div className="flex flex-wrap gap-2">
                {patient.currentMedications.map((med, idx) => (
                  <span key={idx} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold border border-blue-100">
                    {med}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Treatment Sessions Card */}
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <div>
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <History size={20} className="text-blue-600" />
                  الجلسات العلاجية السابقة
                </h3>
              </div>
              <button 
                onClick={() => setShowAddSession(true)}
                className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-all text-sm shadow-md active:scale-95"
              >
                <Plus size={18} />
                جلسة جديدة
              </button>
            </div>

            {/* New Session Form Overlay */}
            {showAddSession && (
              <div className="p-6 bg-blue-50 border-b border-blue-100 animate-in slide-in-from-top duration-300">
                <form onSubmit={handleAddSession} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="flex flex-col">
                    <label className="text-xs font-bold text-slate-500 mb-1">تاريخ الجلسة</label>
                    <input 
                      required 
                      type="date" 
                      className="p-2 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" 
                      value={newSession.date}
                      onChange={(e) => setNewSession({...newSession, date: e.target.value})}
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-xs font-bold text-slate-500 mb-1">نوع العلاج</label>
                    <input 
                      required 
                      type="text" 
                      placeholder="مثال: جلسة ليزر" 
                      className="p-2 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                      value={newSession.type}
                      onChange={(e) => setNewSession({...newSession, type: e.target.value})}
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-xs font-bold text-slate-500 mb-1">الجرعة الدوائية</label>
                    <input 
                      type="text" 
                      placeholder="مثال: 500 ملغ" 
                      className="p-2 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                      value={newSession.dosage}
                      onChange={(e) => setNewSession({...newSession, dosage: e.target.value})}
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-xs font-bold text-slate-500 mb-1">ملاحظات الطبيب</label>
                    <input 
                      type="text" 
                      placeholder="أي ملاحظات إضافية" 
                      className="p-2 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                      value={newSession.notes}
                      onChange={(e) => setNewSession({...newSession, notes: e.target.value})}
                    />
                  </div>
                  <div className="lg:col-span-4 flex justify-end gap-2 mt-2">
                    <button 
                      type="button"
                      onClick={() => setShowAddSession(false)}
                      className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-200 rounded-xl"
                    >
                      إلغاء
                    </button>
                    <button 
                      type="submit"
                      className="px-6 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all"
                    >
                      إضافة الجلسة للسجل
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="overflow-x-auto">
              <table className="w-full text-right">
                <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold">
                  <tr>
                    <th className="px-6 py-4">التاريخ</th>
                    <th className="px-6 py-4">نوع العلاج</th>
                    <th className="px-6 py-4">الجرعة</th>
                    <th className="px-6 py-4">الملاحظات</th>
                    <th className="px-6 py-4 w-10"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {sessions.map((session) => (
                    <tr key={session.id} className="hover:bg-slate-50 transition-colors group">
                      <td className="px-6 py-4 font-semibold text-slate-700">{session.date}</td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-lg text-xs font-bold">
                          {session.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-600">{session.dosage}</td>
                      <td className="px-6 py-4 text-slate-500 text-sm">{session.notes}</td>
                      <td className="px-6 py-4">
                        <button className="text-slate-300 group-hover:text-slate-600">
                          <MoreVertical size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {sessions.length === 0 && (
                    <tr>
                      <td colSpan="5" className="px-6 py-10 text-center text-slate-400 italic">
                        لا توجد جلسات مسجلة حالياً
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </main>

      {/* Footer Branding */}
      <footer className="mt-10 px-6 text-center text-slate-400 text-xs">
        <p>© 2024 عيادة الرواد - نظام إدارة السجلات الطبية المتكامل</p>
      </footer>
    </div>
  );
};

