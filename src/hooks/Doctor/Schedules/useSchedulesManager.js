import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { doctorApi } from "../../../api/doctorApi";
import toast from "react-hot-toast";

export function useSchedulesManager() {
  const queryClient = useQueryClient();
  const [viewType, setViewType] = useState("daily");
  const [selectedSchedule, setSelectedSchedule] = useState(null);
  const today = new Date();
  const month = today.getMonth() + 1;
  const year = today.getFullYear();

  // ================= FETCH SCHEDULES =================
  const { data, isLoading } = useQuery({
    queryKey: ["schedules", viewType, month, year],
    queryFn: async () => {
      let res;
      switch (viewType) {
        case "daily":
          res = await doctorApi.getAllSchedulesFilterDay();
          break;

        case "weekly":
          res = await doctorApi.getAllSchedulesWeekly();
          break;

        case "monthly":
          res = await doctorApi.getAllSchedulesMonthly({ month, year });
          break;

        default:
          res = await doctorApi.viewsMySchedules();
      }

      return res?.data || [];
    },
    keepPreviousData: true,
  });

  const schedules = data || [];

  // ================= SLOTS =================
  const slotsQuery = useQuery({
    queryKey: ["slots", selectedSchedule?.date],
    queryFn: () =>
      doctorApi.getAvailableSlots(selectedSchedule.date),
    enabled: !!selectedSchedule,
  });

  const slots = slotsQuery.data?.data || [];

  // ================= SAVE (ADD / UPDATE) =================
  const saveMutation = useMutation({
    mutationFn: async ({ mode, data }) => {
      if (mode === "add") return doctorApi.storeSchedule(data);
      return doctorApi.updateSchedule(data.id, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["schedules"]);
      toast.success("تم الحفظ بنجاح");
    },
    onError: () => {
      toast.error("حدث خطأ أثناء الحفظ");
    },
  });

  // ================= DELETE =================
  const deleteMutation = useMutation({
    mutationFn: (id) => doctorApi.deleteSchedule(id),
    onSuccess: () => {
      queryClient.invalidateQueries(["schedules"]);
      toast.success("تم حذف الدوام بنجاح");
    },
    onError: () => {
      toast.error("فشل حذف الدوام");
    },
  });

  // ================= ACTIONS =================
  const openSlots = (schedule) => {
    setSelectedSchedule(schedule);
  };

  const saveSchedule = (mode, data) => {
    saveMutation.mutate({ mode, data });
  };

  const deleteSchedule = (id) => {
    deleteMutation.mutate(id);
  };

  return {
    state: {
      schedules,
      loading: isLoading,
      viewType,
      selectedSchedule,
      slots,
      slotsLoading: slotsQuery.isLoading,
      actionLoading: saveMutation.isPending || deleteMutation.isPending,
    },

    actions: {
      setViewType,
      openSlots,
      saveSchedule,
      deleteSchedule,
      setSelectedSchedule,
    },
  };
}