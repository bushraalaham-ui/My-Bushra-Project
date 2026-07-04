import { getAccordionActionsUtilityClass } from '@mui/material/AccordionActions';
import axiosClient from './axiosClient';
import { DOCTOR_ENDPOINTS } from './constants';
import { getAlertTitleUtilityClass } from '@mui/material/AlertTitle';

export const doctorApi = {
  getAllPatients: () => axiosClient.post(DOCTOR_ENDPOINTS.LIST_PATIENTS),
  GETPATIENTSEARCH: (data) => axiosClient.post(DOCTOR_ENDPOINTS.GET_PATIENT_SEARCH, data),
  createSession: (data) => axiosClient.post(DOCTOR_ENDPOINTS.ADD_SESSION, data),
  updateSession: (id, data) => axiosClient.put(DOCTOR_ENDPOINTS.UPDATE_SESSION(id), data),
  getPatientHistory: (patientId) => axiosClient.get(DOCTOR_ENDPOINTS.SESSIONS_HISTORY(patientId)),

  // ================= SCHEDULE =================

  storeSchedule: (data) =>axiosClient.post(DOCTOR_ENDPOINTS.STORE_SCHEDULE, data),
  updateSchedule: (id, data) =>axiosClient.post(DOCTOR_ENDPOINTS.UPDATE_SCHEDULE(id), data),
  deleteSchedule: (id) =>axiosClient.delete(DOCTOR_ENDPOINTS.DELETE_SCHEDULE(id)),
  getAvailableSlots: ( date) =>axiosClient.get(DOCTOR_ENDPOINTS.AVAILABLE_SLOTS, { params: {  date } }),
  viewsMySchedules: () => axiosClient.get(DOCTOR_ENDPOINTS.viewsMySchedules),
  getAllSchedulesMonthly: ({ month, year }) =>axiosClient.post(DOCTOR_ENDPOINTS.getAllSchedulesMonthly, { month, year }),
  getAllSchedulesFilterDay: () => axiosClient.get(DOCTOR_ENDPOINTS.getAllSchedulesFilterDay),
  getAllSchedulesWeekly: () => axiosClient.get(DOCTOR_ENDPOINTS.getAllSchedulesWeekly),

//  (Protocols)
  getAllProtocolwithDrugs:()=>axiosClient.get(DOCTOR_ENDPOINTS.GETAllProtocolwithDrugs),
  getProtocolwithDrugsbyid:(id)=> axiosClient.get(DOCTOR_ENDPOINTS.GETProtocolwithDrugsById(id)),
  storeProtocol: (data) => axiosClient.post(DOCTOR_ENDPOINTS.STORE, data),
  updateProtocol: (id, data) => axiosClient.post(DOCTOR_ENDPOINTS.UPDATE(id), data),
  deleteProtocol: (id) => axiosClient.delete(DOCTOR_ENDPOINTS.DELETE(id)),

//  (Drugs)
  storeDrug: (data) => axiosClient.post(DOCTOR_ENDPOINTS.STORE_DRUG, data),
  updateDrug: (id, data) => axiosClient.post(DOCTOR_ENDPOINTS.UPDATE_DRUG(id), data),
  deleteDrug: (id) => axiosClient.delete(DOCTOR_ENDPOINTS.DELETE_DRUG(id)),
};