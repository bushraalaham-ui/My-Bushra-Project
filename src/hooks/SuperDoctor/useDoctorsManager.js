import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import superDoctorApi from "../../api/superDoctorApi";

export function useDoctorsManager() {
  const [searchTerm, setSearchTerm] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: ["doctors"],
    queryFn: async () => {
      const res = await superDoctorApi.getAllDoctors();
      return res?.data || [];
    },
    staleTime: 1000 * 60 * 5,
  });

  const doctors = data || [];

  // فلترة محسنة (memo)
  const filteredDoctors = useMemo(() => {
    return doctors.filter((doc) =>
      doc.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.specialization?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [doctors, searchTerm]);

  return {
    state: {
      doctors,
      filteredDoctors,
      loading: isLoading,
      searchTerm,
    },
    actions: {
      setSearchTerm,
    },
  };
}