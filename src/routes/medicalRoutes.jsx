import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom'; 
import { useSelector } from 'react-redux';
import { MedicalLogin_Otp } from '../Pages/Auth/MedicalLogin&Otp';
import { MedicalLayout } from '../Pages/MedicalLayout';
import { DoctorDashboard } from '../Pages/Doctor/DoctorDashboard';
import { SuperDoctorDash } from '../Pages/Super_Doctor/SuperDoctorDash';
import { SecretaryDashboard } from '../Pages/Secretary/SecretaryDashboard';
import { MyPatientsPage } from '../Pages/SuperDoctor&Doctor/MyPatientsPage';
import { PatientDetail } from '../Pages/SuperDoctor&Doctor/PatientDetailPage';
import { AccountManagement } from '../Pages/Super_Doctor/AccountManagement';
import { PatientTransfer } from '../Pages/SuperDoctor&Doctor/PatientTransfer';
import { GeneralAppointments } from '../Pages/SuperDoctor&Doctor/GeneralAppointments';
import { DoctorsManagement } from '../Pages/Super_Doctor/DoctorsManagement';
// import { NotificationsManager } from './Pages/NotificationsManager';
import { HealthTipsManager } from '../Pages/Super_Doctor/HealthTipsManager';
import { PatientProfile } from '../Pages/SuperDoctor&Doctor/PatientProfile';
import { DoctorConsultations } from '../Pages/SuperDoctor&Doctor/DoctorConsultations';
import { TreatmentProtocols } from '../Pages/SuperDoctor&Doctor/Protocol';
import { ArchiveManagement } from '../Pages/SuperDoctor&Doctor/ArchiveManagement';
import { LabSystem } from '../Pages/SuperDoctor&Doctor/LabSystem';
import { AppointmentRequests } from '../Pages/Secretary/AppointmentRequests';
import { PatientRegistration } from '../Pages/Secretary/PatientRegistration';
import { PaymentManagement } from '../Pages/Secretary/PaymentManagement';
import { MedicalRecords } from '../Pages/Secretary/MedicalRecords';
import { MedicalTests } from '../Pages/Secretary/MedicalTests';
import { Profile } from '../Pages/Secretary/Profile';
import { DoctorSchedule } from '../Pages/SuperDoctor&Doctor/DoctorSchedule';
import { UserJoinRequest } from '../Pages/Auth/UserJoinRequest';
import { Forgot_Reset_Password } from '../Pages/Auth/Forgot_Reset_Password';
import CenterSettings from '../Pages/Super_Doctor/CenterSettings';
import { SchedulesManagement } from '../Pages/SuperDoctor&Doctor/SchedulesMangment';

import ProtectedRoute from './ProtectedRoute';

function PlaceholderPage({ title }) {
  return (
    <div className="p-6">
      <div 
        className="bg-white rounded-lg p-12 text-center border border-gray-200"
        style={{ 
          boxShadow: 'var(--shadow-md)',
          borderRadius: 'var(--radius-lg)'
        }}
      >
        <h1 className="text-2xl font-bold mb-2" style={{ color: 'var(--color-dark-navy)' }}>
          {title}
        </h1>
        <p className="text-gray-600">هذه الصفحة قيد التطوير</p>
      </div>
    </div>
  );
}

export const medicalRouter = createBrowserRouter([
  {
    path: '/login',
    element: <MedicalLogin_Otp />,
  },
   
  // {
  //   path: '/schedules_mangment',
  //   element: <SchedulesManagement />,
  // },

  {
    path: '/register',
    element: <UserJoinRequest />,
  },
  {
    path: '/forgot-password',
    element: <Forgot_Reset_Password />,
  },
    {
    path: '/requestNotificationPermission',
    element: <requestNotificationPermission />,
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <Navigate to="/super-dashboard" replace />
      </ProtectedRoute>
    ),
  },
  // (Super Doctor)
  {
    path: '/super-dashboard',
    element: (
      <ProtectedRoute allowedRoles={['super_doctor']}>
        <MedicalLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <SuperDoctorDash /> },
    ],
  },
  {
    path: '/account-management',
    element: (
      <ProtectedRoute allowedRoles={['super_doctor']}>
        <MedicalLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <AccountManagement /> }, 
    ],
  },


   {
  path: '/schedules_mangment',
  element: (
    <ProtectedRoute allowedRoles={['super_doctor', 'doctor']}>
      <MedicalLayout />
    </ProtectedRoute>
  ),
  children: [
    { index: true, element: <SchedulesManagement /> }, 
  ],
},


   {
    path: '/center-settings',
    element: (
      <ProtectedRoute allowedRoles={['super_doctor']}>
        <MedicalLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <CenterSettings /> }, 
    ],
  },
  {
    path: '/patients/:id',
    element: (
      <ProtectedRoute allowedRoles={['doctor','super_doctor']}>
        <MedicalLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <PatientProfile /> }, 
    ],
  },
  // مسارات الأطباء (Doctors)
  {
    path: '/doctor-dashboard',
    element: (
      <ProtectedRoute allowedRoles={['doctor', 'super_doctor']}>
        <MedicalLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <DoctorDashboard /> },
    ],
  },
  {
    path: '/my-patients',
    element: (
      <ProtectedRoute allowedRoles={['doctor', 'super_doctor']}>
        <MedicalLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <MyPatientsPage /> },
    ],
  },
    {
    path: '/PatientDetail',
    element: (
      <ProtectedRoute allowedRoles={['doctor', 'super_doctor']}>
        <MedicalLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <PatientDetail /> },
    ],
  },
  {
    path: '/appointments',
    element: (
      <ProtectedRoute allowedRoles={['doctor','super_doctor']}>
        <MedicalLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <GeneralAppointments /> },
    ],
  },
  {
    path:'/doctor-management',
    element: (
      <ProtectedRoute allowedRoles={['super_doctor']}>
        <MedicalLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <DoctorsManagement /> },
    ],
  },
  {
    path: '/HealthTipsManager',
    element: (
      <ProtectedRoute allowedRoles={['super_doctor']}>
        <MedicalLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <HealthTipsManager /> },
    ],
  },
  {
    path: '/consultations',
    element: (
      <ProtectedRoute allowedRoles={['doctor', 'super_doctor']}>
        <MedicalLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <DoctorConsultations /> },
    ],
  },
  {
    path: '/protocols',
    element: (
      <ProtectedRoute allowedRoles={['doctor', 'super_doctor']}>
        <MedicalLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <TreatmentProtocols /> },
    ],
  },
  {
    path: '/analytics',
    element: (
      <ProtectedRoute allowedRoles={['doctor', 'super_doctor']}>
        <MedicalLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <LabSystem /> },
    ],
  },
  // {
  //   path: '/alerts', 
  //   element: (
  //     <ProtectedRoute allowedRoles={['doctor', 'super_doctor']}>
  //       <MedicalLayout />
  //     </ProtectedRoute>
  //   ),
  //   children: [
  //     { index: true, element: <NotificationsManager /> }, 
  //   ],
  // },
  // مسارات السكرتارية (Secretary)
  {
    path: '/secretary-dashboard',
    element: (
      <ProtectedRoute allowedRoles={['secretary']}>
        <MedicalLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <SecretaryDashboard /> },
    ],
  },
  {
    path: '/appointment-requests',
    element: (
      <ProtectedRoute allowedRoles={['secretary']}>
        <MedicalLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <AppointmentRequests /> },
    ],
  },
  {
    path: '/patient-registration',
    element: (
      <ProtectedRoute allowedRoles={['secretary']}>
        <MedicalLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <PatientRegistration /> },
    ],
  },
////////////////
{
  path: '/medical-records',
  element: (
    <ProtectedRoute allowedRoles={['secretary']}>
      <MedicalLayout />
    </ProtectedRoute>
  ),
  children: [
    { index: true, element: <MedicalRecords /> },
  ],
},
{
  path: '/medical-tests',
  element: (
    <ProtectedRoute allowedRoles={['secretary']}>
      <MedicalLayout />
    </ProtectedRoute>
  ),
  children: [
    { index: true, element: <MedicalTests /> },
  ],
},
{
  path: '/profile',
  element: (
    <ProtectedRoute allowedRoles={['secretary']}>
      <MedicalLayout />
    </ProtectedRoute>
  ),
  children: [
    { index: true, element: <Profile /> },
  ],
},

////////////////
 
  {
    path: '/payments',
    element: (
      <ProtectedRoute allowedRoles={['secretary']}>
        <MedicalLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <PaymentManagement /> },
    ],
  },
  /*{
    path: '/financial-reports',
    element: (
      <ProtectedRoute allowedRoles={['secretary']}>
        <MedicalLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <PlaceholderPage title="التقارير المالية" /> },
    ],
  },*/
  {
    path: '/doctor-schedule',
    element: (
      <ProtectedRoute allowedRoles={['secretary']}>
        <MedicalLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <DoctorSchedule /> },
    ],
  },
  {
    path: '/case-management',
    element: (
      <ProtectedRoute allowedRoles={['super_doctor']}>
        <MedicalLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <PatientTransfer /> }, 
    ],
  },
  {
    path: '/archive-management',
    element: (
      <ProtectedRoute allowedRoles={['doctor','super_doctor']}>
        <MedicalLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <ArchiveManagement /> }, 
    ],
  },
  {
    path: '*',
    element: <Navigate to="/doctor-dashboard" replace />,
  },
]);