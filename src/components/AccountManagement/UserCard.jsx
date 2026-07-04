import React from 'react';

import {
  MoreVertical,
  CheckCircle2,
  ArrowUpCircle,
  Mail,
  Phone,
  User,
  XCircle,
  ArrowRightLeft,
} from 'lucide-react';

import {
  ACCOUNT_TABS,
  ROLES,
} from '../../shared/constants/roleRoutes';

export function UserCard({
  user,
  activeTab,
  actionLoadingId,
  handleAction,
}) {

  const isDoctor =user.role === ROLES.DOCTOR;

  const isSuperDoctor =user.role === ROLES.SUPER_DOCTOR;

  const roleStyles = isDoctor
    ? 'bg-blue-50 text-blue-600'
    : isSuperDoctor
    ? 'bg-amber-50 text-amber-600'
    : 'bg-purple-50 text-purple-600';

  const roleLabel = isDoctor
    ? 'طبيب مختص'
    : isSuperDoctor
    ? 'سوبر دكتور'
    : 'إدارة استقبال';

  return (
    <div
      className={`group flex flex-col md:flex-row md:items-center justify-between p-7 transition-all hover:bg-blue-50/20 relative ${
        actionLoadingId === user.id
          ? 'opacity-50 pointer-events-none'
          : ''
      }`}
    >

      {/* USER INFO */}
      <div className="flex items-center gap-5 md:w-1/3">

        <div className="relative">

          <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center text-[#25527E] font-black text-xl border border-white shadow-sm overflow-hidden">
            {user.name.charAt(0)}
          </div>

          <div
            className={`absolute -bottom-1 -right-1 p-1 rounded-lg border-2 border-white shadow-sm ${
              user.gender === 'female'
                ? 'bg-pink-500'
                : 'bg-blue-500'
            }`}
          >
            <User size={8} className="text-white" />
          </div>
        </div>

        <div>

          <h3 className="font-black text-[#25527E] text-[16px]">
            {user.name}
          </h3>

          <div className="flex items-center gap-2 mt-1">

            <span
              className={`text-[11px] font-black px-2 py-0.5 rounded-md ${roleStyles}`}
            >
              {roleLabel}
            </span>
          </div>
        </div>
      </div>

      {/* CONTACT */}
      <div className="flex flex-col md:flex-row gap-4 sm:gap-10 mt-4 md:mt-0 md:w-1/3">

        <div className="flex items-center gap-3 text-gray-400">

          <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-white transition-colors">
            <Mail size={14} className="text-[#4A7299]" />
          </div>

          <span className="text-[16px] font-bold truncate max-w-[180px]">
            {user.email}
          </span>
        </div>

        <div className="flex items-center gap-3 text-gray-400">

          <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-white transition-colors">
            <Phone size={14} className="text-[#4A7299]" />
          </div>

          <span className="text-[16px] font-bold">
            {user.phone}
          </span>
        </div>
      </div>

      {/* ACTIONS */}
      <div className="flex items-center justify-end gap-3 mt-4 md:mt-0 md:w-1/3">
        {activeTab === ACCOUNT_TABS.PENDING && (
          <div className="flex items-center gap-2 animate-in fade-in slide-in-from-left-2">
            <button
              onClick={() =>
                handleAction(user.id, 'accept')
              }
              className="px-6 py-2.5 bg-green-500 text-white rounded-xl font-black text-[11px] hover:bg-green-600 shadow-md shadow-green-100 transition-all flex items-center gap-2"
            >
              <CheckCircle2 size={14} />
              قبول
            </button>

            <button
              onClick={() =>
                handleAction(user.id, 'reject')
              }
              className="px-6 py-2.5 bg-red-50 text-red-500 rounded-xl font-black text-[11px] hover:bg-red-500 hover:text-white transition-all flex items-center gap-2"
            >
              <XCircle size={14} />
              رفض
            </button>
          </div>
        )}

        {activeTab === ACCOUNT_TABS.ACCEPTED && (
          <div className="flex items-center gap-2 animate-in fade-in">

            {isDoctor && (
              <button
                onClick={() =>
                  handleAction(user.id, 'promote')
                }
                className="px-6 py-2.5 bg-indigo-50 text-indigo-600 rounded-xl font-black text-[11px] hover:bg-indigo-600 hover:text-white transition-all flex items-center gap-2"
              >
                <ArrowUpCircle size={14} />
                ترقية لسوبر دكتور
              </button>
            )}

            <div className="p-2.5 bg-green-50 text-green-600 rounded-xl font-black text-[10px]">
              حساب نشط
            </div>
          </div>
        )}

        {activeTab === ACCOUNT_TABS.SUPER && (
          <button
            onClick={() =>
              handleAction(user.id, 'promote')
            }
            className="px-6 py-2.5 bg-amber-50 text-amber-600 rounded-xl font-black text-[11px] hover:bg-amber-600 hover:text-white transition-all flex items-center gap-2"
          >
            <ArrowRightLeft size={14} />
            خفض الصلاحية
          </button>
        )}

        <button className="p-2.5 text-gray-300 hover:bg-gray-100 rounded-xl transition-all">
          <MoreVertical size={18} />
        </button>
      </div>
    </div>
  );
}