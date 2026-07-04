import axios from 'axios';
import { toast } from 'react-hot-toast';
import { BASE_URL } from './constants';
import{ getStoredToken } from '../shared/utils/authStorage';
const axiosClient = axios.create({
    baseURL: BASE_URL,
    headers: {
      'Accept': 'application/json',
      'ngrok-skip-browser-warning': 'true' 
    },
});

axiosClient.interceptors.request.use(
    (config) => {
        const token = getStoredToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

axiosClient.interceptors.response.use(
    (response) => response.data,
    (error) => {
        const message = error.response?.data?.message || "حدث خطأ في الاتصال";

        if (error.response?.status === 401) {
            toast.error("انتهت الجلسة، يرجى تسجيل الدخول");
            clearAuthStorage();
            setTimeout(() => { window.location.href = '/login'; }, 1500);
        } 
        else if (error.response?.status === 500) {
            toast.error("خطأ في السيرفر");
        }
        else {
            toast.error(message);
        }

        return Promise.reject(error);
    }
);

export default axiosClient;