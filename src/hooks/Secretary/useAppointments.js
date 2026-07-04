import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { superDoctorApi } from '../../api/superDoctorApi';
import { secretaryApi } from '../../api/secretaryApi';


// 🔹 1. جلب الأطباء
export const useDoctors = () => {
  return useQuery({
    queryKey: ['doctors'],
    queryFn: async () => {
      const response = await superDoctorApi.getAllDoctors();
      return response.data;
    },
  });
};


// 🔹 2. جلب المواعيد حسب الدكتور
export const useAppointments = (doctorId) => {
  return useQuery({
    queryKey: ['appointments', doctorId],

    queryFn: async () => {
      const response = await secretaryApi.getAppointments(doctorId);
        console.log("🔥 RAW API RESPONSE:", response);

      return response.data; // مهم
    },

    enabled: !!doctorId && doctorId !== 'all',
    keepPreviousData: true,
  });
};


// 🔹 3. تحديث حالة الموعد
export const useUpdateAppointmentStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }) =>
      secretaryApi.updateAppointmentStatus(id, status),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['appointments'],
      });
    },
  });
};