import axiosClient from './axiosClient'; 
import { AUTH_ENDPOINTS } from './constants';
import { PROFILE_ENDPOINTS } from './constants';
export const authApi = {
register: (formData) => {
    return axiosClient.post(AUTH_ENDPOINTS.REGISTER, formData, {
    headers: {'Content-Type': 'multipart/form-data',}, });},
login: (credentials) => axiosClient.post(AUTH_ENDPOINTS.LOGIN, credentials),  
verifyOtp: (otpData) => axiosClient.post(AUTH_ENDPOINTS.VERIFY_OTP, otpData),
resendOtp: (email) => axiosClient.post(AUTH_ENDPOINTS.RESEND_OTP, { email }),
forgotPassword: (email) =>  axiosClient.post(AUTH_ENDPOINTS.FORGOT_PASSWORD, { email: email }),
resetPassword: (data) => axiosClient.post(AUTH_ENDPOINTS.RESET_PASSWORD, data),
logout: () => axiosClient.post(AUTH_ENDPOINTS.LOGOUT),
getCurrentUser: () => axiosClient.get(AUTH_ENDPOINTS.ME),
getProfile: () => axiosClient.post(PROFILE_ENDPOINTS.SHOW),
updateProfile: (data) => axiosClient.post(PROFILE_ENDPOINTS.UPDATE, data, {
    headers: { 'Content-Type': 'multipart/form-data' } 
  }),
};