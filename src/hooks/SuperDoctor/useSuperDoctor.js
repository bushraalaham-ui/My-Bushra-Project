// // hooks/useSuperDoctor.js
// import { useQuery } from '@tanstack/react-query';
// import { superDoctorApi } from '../../api/superDoctorApi';

// export const usePaymentDashboard = () => {
//   const urlQuery = useQuery({
//     queryKey: ['paymera-url'],
//     queryFn: async () => {
//       const res = await superDoctorApi.getPaymeraDashboard();
//       return res.data;
//     },
//     staleTime: 1000 * 60 * 30, 
//   });

//   const statsQuery = useQuery({
//     queryKey: ['payment-stats'],
//     queryFn: async () => {
//       const res = await superDoctorApi.getPaymentStatistics();
//       return res.data;
//     },
//     refetchInterval: 1000 * 60 * 5, 
//   });

//   return {
//     paymeraUrl: urlQuery.data?.url,
//     paymentStats: statsQuery.data,
//     isLoading: urlQuery.isLoading || statsQuery.isLoading,
//     isError: urlQuery.isError || statsQuery.isError,
//     refetch: () => {
//       urlQuery.refetch();
//       statsQuery.refetch();
//     }
//   };
// };


import { useQuery } from '@tanstack/react-query';
import { superDoctorApi } from '../../api/superDoctorApi';

export const usePaymentDashboard = () => {
  const urlQuery = useQuery({
    queryKey: ['paymera-url'],
    queryFn: async () => {
      const res = await superDoctorApi.getPaymeraDashboard();
      return res.data;
    },
    staleTime: 1000 * 60 * 30,
  });

  const statsQuery = useQuery({
    queryKey: ['payment-stats'],
    queryFn: async () => {
      const res = await superDoctorApi.getPaymentStatistics();
      return res.data;
    },
    refetchInterval: 1000 * 60 * 5,
  });

  const stats = statsQuery.data;
  const chartData = stats
    ? [
        { name: 'مقبول', value: Number(stats.accepted?.amount) || 0 },
        { name: 'معلق', value: Number(stats.pending?.amount) || 0 },
        { name: 'فاشل', value: Number(stats.failed?.amount) || 0 },
        { name: 'ملغي', value: Number(stats.canceled?.amount) || 0 },
      ]
    : [];

  const totalAmount = Number(stats?.total_amount) || 0;

  const counts = {
    accepted: stats?.accepted?.count || 0,
    pending: stats?.pending?.count || 0,
    canceled: stats?.canceled?.count || 0,
    failed: stats?.failed?.count || 0,
  };

  return {
    paymeraUrl: urlQuery.data?.url,

    chartData,
    totalAmount,
    counts,

    isLoading: urlQuery.isLoading || statsQuery.isLoading,
    isError: urlQuery.isError || statsQuery.isError,

    refetch: () => {
      urlQuery.refetch();
      statsQuery.refetch();
    }
  };
};