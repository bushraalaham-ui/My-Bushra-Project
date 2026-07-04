export const BASE_URL = "http://midical.kfo-card.com/";

// Auth Endpoints
export const AUTH_ENDPOINTS = {
  REGISTER: `${BASE_URL}api/register`,
  LOGIN: `${BASE_URL}api/login`,
  VERIFY_OTP: `${BASE_URL}api/verify-otp`,
  RESEND_OTP: `${BASE_URL}api/resend-otp`,
  RESET_PASSWORD: `${BASE_URL}api/resetPassword`,
  FORGOT_PASSWORD: `${BASE_URL}api/forgotPassword`,
  LOGOUT: `${BASE_URL}api/user/user_logout`,
  ME: `${BASE_URL}api/user/me`,
};

export const PROFILE_ENDPOINTS = {
  SHOW: `${BASE_URL}api/showProfile`,
  UPDATE: `${BASE_URL}api/patient/profile`,
};

// Doctor 
export const DOCTOR_ENDPOINTS = {
  LIST_PATIENTS: `${BASE_URL}api/getPatient`,
  GET_PATIENT_SEARCH: `${BASE_URL}api/getPatient`,
  ADD_SESSION: `${BASE_URL}api/sessions/create`,
  UPDATE_SESSION: (id) => `${BASE_URL}api/sessions/update/${id}`,
  SESSIONS_HISTORY: (patientId) => `${BASE_URL}api/patients/${patientId}/history`,

  // ================= SCHEDULE =================
  STORE_SCHEDULE: `${BASE_URL}api/storeSchedule`,
  UPDATE_SCHEDULE: (id) => `${BASE_URL}api/schedule/${id}`,
  DELETE_SCHEDULE: (id) => `${BASE_URL}api/schedule/${id}`,
  viewsMySchedules: `${BASE_URL}api/doctor/schedules`,
  // ================= SLOTS =================
  AVAILABLE_SLOTS: `${BASE_URL}api/available-slots`,
  getAllSchedulesMonthly: `${BASE_URL}api/doctor/getAllSchedulesMonth`,
  getAllSchedulesFilterDay: `${BASE_URL}api/doctor/getAllSchedulesFilterDay`,
  getAllSchedulesWeekly: `${BASE_URL}api/doctor/getAllSchedulesWeek`,



  //(Protocols)
  GETAllProtocolwithDrugs: `${BASE_URL}api/showAllProtocolwithDrugs`,
  GETProtocolwithDrugsById: (id) => `${BASE_URL}api/showProtocolwithDrugs/${id}`,
  STORE: `${BASE_URL}api/protocols`,
  UPDATE: (id) => `${BASE_URL}api/protocols/${id}`,
  DELETE: (id) => `${BASE_URL}api/protocols/${id}`,
  
  // (Drugs)
  STORE_DRUG: `${BASE_URL}api/drugs`,
  UPDATE_DRUG: (id) => `${BASE_URL}api/drugs/${id}`,
  DELETE_DRUG: (id) => `${BASE_URL}api/drugs/${id}`,

};

// Secretary 
export const SECRETARY_ENDPOINTS = {
  LIST_APPOINTMENTS:(id)=> `${BASE_URL}api/appointments/grouped/${id}`,
  UpdateStatusAppointment:(id) => `${BASE_URL}api/appointments/${id}/status`,
  CREATE_APPOINTMENT: `${BASE_URL}api/appointments/create`,
  CANCEL_APPOINTMENT: (id) => `${BASE_URL}api/appointments/cancel/${id}`,
  REVENUE: `${BASE_URL}api/financials/revenue`, // الإيرادات
  EXPENSES: `${BASE_URL}api/financials/expenses`, // المصاريف
};

// SuperDoctor 
export const SUPER_DOCTOR_ENDPOINTS = {
  PAYMERA_DASHBOARD: `${BASE_URL}api/payment/dashboard`,
  PaymentStatistics: `${BASE_URL}api/PaymentStatistics`,

  GET_DOCTORS: `${BASE_URL}api/getDoctorsWithSpecialization`,

  GET_ADVICES: `${BASE_URL}api/getAdvicesForPatientsAndSuper`,
  STORE_ADVICE: `${BASE_URL}api/storeAdvices`,
  UPDATE_ADVICE: (id) => `${BASE_URL}api/updateAdvice/${id}`,
  DELETE_ADVICE: (id) => `${BASE_URL}api/destroyAdvice/${id}`,

  updateCenterInfo: (id) => `${BASE_URL}api/updateCenterInformation/${id}`,
  storeCenterInfo: `${BASE_URL}api/storeCenterInformation`,
  GET_CENTER_INFO: `${BASE_URL}api/showCenterInformation`,

  GET_PSYCH_SUPPORT: `${BASE_URL}api/showPsychologicalSupport`,
  STORE_PSYCH_SUPPORT: `${BASE_URL}api/storePsychologicalSupport`,
  UPDATE_PSYCH_SUPPORT: (id) => `${BASE_URL}api/updatePsychologicalSupport/${id}`,
  DELETE_PSYCH_SUPPORT: (id) => `${BASE_URL}api/destroyPsychologicalSupport/${id}`,


  // ================= USERS =================

  GET_PENDING_USERS: `${BASE_URL}api/getPendingUsers`,
  GET_Approved_Users: `${BASE_URL}api/approved-users`,
  GET_Rejected_Users: `${BASE_URL}api/rejected-users`,
  GET_super_doctors: `${BASE_URL}api/super-doctors`,
  ACCEPT_USER: (id) => `${BASE_URL}api/approveUser/${id}`,
  REJECT_USER: (id) => `${BASE_URL}api/rejectUser/${id}`,
  TOGGLE_DOCTOR_ROLE: (id) => `${BASE_URL}api/toggleDoctorRole/${id}`,
};