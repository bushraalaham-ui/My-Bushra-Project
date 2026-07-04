
// import { useState, useMemo } from "react";
// import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
// import superDoctorApi from "../../api/superDoctorApi";
// import toast from "react-hot-toast";

// export function useAccountsManager() {
//   const queryClient = useQueryClient();
//   const [activeTab, setActiveTab] = useState("pending");
//   const [searchTerm, setSearchTerm] = useState("");
//   const [actionLoadingId, setActionLoadingId] = useState(null);
//   // ================= FETCH =================
//   const { data, isLoading } = useQuery({
//     queryKey: ["users", activeTab],
//     queryFn: async () => {
//       let res;
//       switch (activeTab) {
//         case "pending":
//           res = await superDoctorApi.getPendingUsers();
//           break;
//         case "accepted":
//           res = await superDoctorApi.getapproved_users();
//           break;
//         case "rejected":
//           res = await superDoctorApi.getrejected_users();
//           break;
//         case "super":
//           res = await superDoctorApi.getsuper_doctors();
//           break;
//         default:
//           res = { data: [] };
//       }

//       return res;
//     },
//     keepPreviousData: true, 
//   });

//   const users = data?.data || [];
//   const message = data?.message;
//   const success = data?.success;
//   // ================= FILTER =================
//   const filteredUsers = useMemo(() => {
//   const term = searchTerm.toLowerCase();
//     return users.filter((user) =>
//     user.name?.toLowerCase().includes(term)
//     );
//   }, [users, searchTerm]);

//   // ================= MUTATION =================
// const mutation = useMutation({
//   mutationFn: async ({ id, type }) => {
//     if (type === "accept") return superDoctorApi.acceptUser(id);
//     if (type === "reject") return superDoctorApi.rejectUser(id);
//     if (type === "promote") return superDoctorApi.toggleDoctorRole(id);
//   },

//   onMutate: ({ id }) => {
//     setActionLoadingId(id);
//   },

//   onSuccess: (_, variables) => {
//   const { id, type } = variables;

//   queryClient.setQueryData(["users", activeTab], (old) => {
//     if (!old) return old;

//     return {
//       ...old,
//       data: old.data.filter((u) => u.id !== id),
//     };
//   });

//   if (type === "accept") {
//     queryClient.invalidateQueries(["users", "accepted"]);
//   }

//   if (type === "reject") {
//     queryClient.invalidateQueries(["users", "rejected"]);
//   }

//   if (type === "promote") {
//     queryClient.invalidateQueries(["users", "super"]);
//     queryClient.invalidateQueries(["users", "accepted"]);
//   }

//   toast.success("تم التحديث بنجاح");
// },
//   onSettled: () => {
//     setActionLoadingId(null);
//   },

//   onError: () => {
//     toast.error("فشل العملية");
//   },
// });

//   // ================= ACTION =================
//   const handleAction = (id, type) => {
//     mutation.mutate({ id, type });
//   };
//  return {
//    state: {
//      users,
//      filteredUsers,
//      loading: isLoading,
//      activeTab,
//      searchTerm,
//      actionLoadingId,
//      message,
//      success,
//    },
//    actions: {
//      setActiveTab,
//      setSearchTerm,
//      handleAction,
//    },
//  };
// }

import { useState, useMemo } from "react";
import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import toast from "react-hot-toast";
import superDoctorApi from "../../api/superDoctorApi";
import {ACCOUNT_TABS,} from "../../shared/constants/roleRoutes";

const tabQueries = {
  [ACCOUNT_TABS.PENDING]: superDoctorApi.getPendingUsers,
  [ACCOUNT_TABS.ACCEPTED]: superDoctorApi.getapproved_users,
  [ACCOUNT_TABS.REJECTED]: superDoctorApi.getrejected_users,
  [ACCOUNT_TABS.SUPER]: superDoctorApi.getsuper_doctors,
};

export function useAccountsManager() {
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState(
    ACCOUNT_TABS.PENDING
  );

  const [searchTerm, setSearchTerm] = useState("");

  const [actionLoadingId, setActionLoadingId] =
    useState(null);

  // ================= FETCH =================

  const { data, isLoading } = useQuery({
    queryKey: ["users", activeTab],

    queryFn: async () => {
      const fn = tabQueries[activeTab];

      return fn ? fn() : { data: [] };
    },

    keepPreviousData: true,
  });

  // ================= DATA =================

  const users = data?.data || [];

  const message = data?.message;

  const success = data?.success;

  // ================= FILTER =================

  const filteredUsers = useMemo(() => {
    const term = searchTerm.toLowerCase();

    return users.filter((user) =>
      user.name?.toLowerCase().includes(term)
    );
  }, [users, searchTerm]);

  // ================= MUTATION =================

  const mutation = useMutation({
    mutationFn: async ({ id, type }) => {
      if (type === "accept") {
        return superDoctorApi.acceptUser(id);
      }

      if (type === "reject") {
        return superDoctorApi.rejectUser(id);
      }

      if (type === "promote") {
        return superDoctorApi.toggleDoctorRole(id);
      }
    },

    onMutate: ({ id }) => {
      setActionLoadingId(id);
    },

    onSuccess: (_, variables) => {
      const { id, type } = variables;

      // حذف العنصر مباشرة من القائمة الحالية
      queryClient.setQueryData(
        ["users", activeTab],
        (old) => {
          if (!old) return old;

          return {
            ...old,
            data: old.data.filter(
              (user) => user.id !== id
            ),
          };
        }
      );

      // تحديث التبويبات المتأثرة
      if (type === "accept") {
        queryClient.invalidateQueries({
          queryKey: ["users", ACCOUNT_TABS.ACCEPTED],
        });
      }

      if (type === "reject") {
        queryClient.invalidateQueries({
          queryKey: ["users", ACCOUNT_TABS.REJECTED],
        });
      }

      if (type === "promote") {
        queryClient.invalidateQueries({
          queryKey: ["users", ACCOUNT_TABS.SUPER],
        });

        queryClient.invalidateQueries({
          queryKey: ["users", ACCOUNT_TABS.ACCEPTED],
        });
      }

      toast.success("تم التحديث بنجاح");
    },

    onError: () => {
      toast.error("فشل العملية");
    },

    onSettled: () => {
      setActionLoadingId(null);
    },
  });

  // ================= ACTIONS =================

  const handleAction = async (id, type) => {
    return mutation.mutateAsync({ id, type });
  };

  // ================= RETURN =================

  return {
    state: {
      users,
      filteredUsers,
      loading: isLoading,
      activeTab,
      searchTerm,
      actionLoadingId,
      message,
      success,
    },

    actions: {
      setActiveTab,
      setSearchTerm,
      handleAction,
    },
  };
}