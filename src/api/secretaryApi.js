import axiosClient from './axiosClient';
import { SECRETARY_ENDPOINTS } from './constants';

export const secretaryApi = {
  getAppointments: (id) => axiosClient.get(SECRETARY_ENDPOINTS.LIST_APPOINTMENTS(id)),
  bookAppointment: (data) => axiosClient.post(SECRETARY_ENDPOINTS.CREATE_APPOINTMENT, data),
  cancelAppointment: (id) => axiosClient.delete(SECRETARY_ENDPOINTS.CANCEL_APPOINTMENT(id)),
  updateAppointmentStatus: (id, status) => axiosClient.put(SECRETARY_ENDPOINTS.UpdateStatusAppointment(id), { status }),
  getFinancialSummary: () => {
    return Promise.all([
      axiosClient.get(SECRETARY_ENDPOINTS.REVENUE),
      axiosClient.get(SECRETARY_ENDPOINTS.EXPENSES)
    ]);
  }
};