
import { useQuery } from '@tanstack/react-query';
import { doctorApi } from '../../api/doctorApi';
import { useMemo } from 'react';

export const usePatients = (searchTerm = "") => {

  const query = useQuery({
    queryKey: ['patients', searchTerm],
    queryFn: async () => {
      let response;
      if (!searchTerm || searchTerm.trim() === "") {
        response = await doctorApi.getAllPatients();
      } else {
        response = await doctorApi.GETPATIENTSEARCH({
          search: searchTerm
        });
      }

      if (response.data && Array.isArray(response.data.data)) {
        return response.data.data;
      }

      if (Array.isArray(response.data)) {
        return response.data;
      }

      return [];
    },

    keepPreviousData: true,
  });

  const patients = query.data || [];

  const stats = useMemo(() => ({
    totalPatients: patients.length,
    medicalRecords: patients.filter(
      p => p.medical_record
    ).length,

    waitingDoctor: patients.filter(
      p => !p.doctor
    ).length,

    activeCases: patients.filter(
      p => p.status === 'approved'
    ).length,

  }), [patients]);

  return {
    patients,
    stats,

    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isError: query.isError,
    refetch: query.refetch,
  };
};