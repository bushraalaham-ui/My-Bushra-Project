import axiosClient from './axiosClient';
import { SUPER_DOCTOR_ENDPOINTS } from './constants';

export const superDoctorApi = {
    getPaymeraDashboard: () => axiosClient.get(SUPER_DOCTOR_ENDPOINTS.PAYMERA_DASHBOARD),
    getPaymentStatistics: () => axiosClient.get(SUPER_DOCTOR_ENDPOINTS.PaymentStatistics),

    getAllDoctors: () => axiosClient.get(SUPER_DOCTOR_ENDPOINTS.GET_DOCTORS),
    // getDashboardStats: () => axiosClient.get(SUPER_DOCTOR_ENDPOINTS.STATS),
    // getAllStaff: () => axiosClient.get(SUPER_DOCTOR_ENDPOINTS.LIST_USERS),
    // createNewStaff: (userData) => axiosClient.post(SUPER_DOCTOR_ENDPOINTS.CREATE_USER, userData),
    // deleteStaffMember: (id) => axiosClient.delete(SUPER_DOCTOR_ENDPOINTS.DELETE_USER(id)),

    
    getCenterInfo: () => axiosClient.get(SUPER_DOCTOR_ENDPOINTS.GET_CENTER_INFO),
    storeCenterInfo: (data) => axiosClient.post(SUPER_DOCTOR_ENDPOINTS.storeCenterInfo, data),
    updateCenterInfo: ( data) => axiosClient.post(SUPER_DOCTOR_ENDPOINTS.updateCenterInfo, data),

    
    getAllAdvices: () => axiosClient.get(SUPER_DOCTOR_ENDPOINTS.GET_ADVICES),
    createAdvice: (data) => axiosClient.post(SUPER_DOCTOR_ENDPOINTS.STORE_ADVICE, data),
    updateAdvice: (id, data) => axiosClient.post(SUPER_DOCTOR_ENDPOINTS.UPDATE_ADVICE(id), data),
    deleteAdvice: (id) => axiosClient.delete(SUPER_DOCTOR_ENDPOINTS.DELETE_ADVICE(id)),


    getAllPsychSupports: () => axiosClient.get(SUPER_DOCTOR_ENDPOINTS.GET_PSYCH_SUPPORT),
    createPsychSupport: (data) => {
        const formData = new FormData();
        formData.append('title', data.title);
        formData.append('content', data.content);
        if (data.image) formData.append('image', data.image);
        
        return axiosClient.post(SUPER_DOCTOR_ENDPOINTS.STORE_PSYCH_SUPPORT, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
    },

    updatePsychSupport: (id, data) => {
        const formData = new FormData();
        formData.append('title', data.title);
        formData.append('content', data.content);
        if (data.image) formData.append('image', data.image);
        
        // استخدام محاكاة الـ PUT عبر POST لضمان توافق Laravel مع ملفات الـ FormData
        formData.append('_method', 'POST'); 

        return axiosClient.post(SUPER_DOCTOR_ENDPOINTS.UPDATE_PSYCH_SUPPORT(id), formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
    },

    deletePsychSupport: (id) => axiosClient.delete(SUPER_DOCTOR_ENDPOINTS.DELETE_PSYCH_SUPPORT(id)),



    // ================= USERS =================

getPendingUsers: () => axiosClient.get(SUPER_DOCTOR_ENDPOINTS.GET_PENDING_USERS),
acceptUser: (id) => axiosClient.post(SUPER_DOCTOR_ENDPOINTS.ACCEPT_USER(id)),
rejectUser: (id) => axiosClient.post(SUPER_DOCTOR_ENDPOINTS.REJECT_USER(id)),
toggleDoctorRole: (id) => axiosClient.post(SUPER_DOCTOR_ENDPOINTS.TOGGLE_DOCTOR_ROLE(id)),
getapproved_users:() => axiosClient.get(SUPER_DOCTOR_ENDPOINTS.GET_Approved_Users),
getrejected_users:()=> axiosClient.get(SUPER_DOCTOR_ENDPOINTS.GET_Rejected_Users),
getsuper_doctors:()=>axiosClient.get(SUPER_DOCTOR_ENDPOINTS.GET_super_doctors)

};

export default superDoctorApi;