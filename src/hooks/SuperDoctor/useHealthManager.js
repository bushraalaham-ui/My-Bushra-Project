// import { useState, useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { fetchHealthData, deleteItem } from '../../redux/slices/healthCenterSlice';
// import { superDoctorApi } from '../../api/superDoctorApi';

// export function useHealthManager() {
//     const dispatch = useDispatch();
//     const { advices, psychSupports, loading } = useSelector((state) => state.healthCenter);

//     const [activeTab, setActiveTab] = useState('medical');
//     const [isModalOpen, setIsModalOpen] = useState(false);
//     const [actionLoading, setActionLoading] = useState(false);
//     const [contentType, setContentType] = useState(null);
//     const [isEditing, setIsEditing] = useState(false);
//     const [currentId, setCurrentId] = useState(null);
//     const [formData, setFormData] = useState({ title: '', content: '' });
//     const [selectedFile, setSelectedFile] = useState(null);

//     useEffect(() => { dispatch(fetchHealthData()); }, [dispatch]);

//     const handleOpenAddModal = () => {
//         setIsEditing(false);
//         setFormData({ title: '', content: '' });
//         setSelectedFile(null);
//         setContentType(null);
//         setIsModalOpen(true);
//     };

//     const handleOpenEditModal = (item, type) => {
//         setIsEditing(true);
//         setCurrentId(item.id);
//         setFormData({ title: item.title, content: item.content });
//         setContentType(type);
//         setSelectedFile(null);
//         setIsModalOpen(true);
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setActionLoading(true);
//         try {
//             if (contentType === 'medical') {
//                 if (isEditing) await superDoctorApi.updateAdvice(currentId, formData);
//                 else await superDoctorApi.createAdvice(formData);
//             } else {
//                 const data = { ...formData, image: selectedFile };
//                 if (isEditing) await superDoctorApi.updatePsychSupport(currentId, data);
//                 else await superDoctorApi.createPsychSupport(data);
//             }
//             setIsModalOpen(false);
//             dispatch(fetchHealthData());
//         } catch (error) { console.error(error); } 
//         finally { setActionLoading(false); }
//     };

//     const confirmDelete = (id, type) => {
//             dispatch(deleteItem({ id, type }));
        
//     };

//     return {
//         state: { advices, psychSupports, loading, activeTab, isModalOpen, actionLoading, contentType, isEditing, formData, selectedFile },
//         actions: { setActiveTab, handleOpenAddModal, handleOpenEditModal, handleSubmit, confirmDelete, setFormData, setSelectedFile, setIsModalOpen, setContentType }
//     };
// }


import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { superDoctorApi } from "../../api/superDoctorApi";
import { toast } from "react-hot-toast";
import { getStoredUser } from "../../shared/utils/authStorage";

export function useHealthManager() {
const HEALTH_QUERY_KEY = ["healthData"];
const queryClient = useQueryClient();
const user = getStoredUser();
const fetchHealthData = async () => {
const [advices, psych] = await Promise.all([
    superDoctorApi.getAllAdvices(),
    superDoctorApi.getAllPsychSupports(),
  ]);

  return {
    advices: Array.isArray(advices) ? advices : advices?.data ?? [],
    psychSupports: Array.isArray(psych) ? psych : psych?.data ?? [],
  };
};
  // 🔹 UI STATE
  // ========================
  const [activeTab, setActiveTab] = useState("medical");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [contentType, setContentType] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [formData, setFormData] = useState({ title: "", content: "" });
  const [selectedFile, setSelectedFile] = useState(null);

  // 🔹 FETCH DATA
  // ========================
  const { data, isLoading } = useQuery({
    queryKey: HEALTH_QUERY_KEY,
    queryFn: fetchHealthData,
    staleTime: 1000 * 60 * 5,
    cacheTime: 1000 * 60 * 10,
    refetchOnWindowFocus: false,
  });

  const advices = data?.advices ?? [];
  const psychSupports = data?.psychSupports ?? [];

  // 🔹 SAVE (CREATE / UPDATE) 🔥 OPTIMISTIC
  // ========================
  const saveMutation = useMutation({
    mutationFn: async () => {
      if (contentType === "medical") {
        return isEditing
          ? superDoctorApi.updateAdvice(currentId, formData)
          : superDoctorApi.createAdvice(formData);
      }

      const payload = {
        ...formData,
        ...(selectedFile && { image: selectedFile }),
      };

      return isEditing
        ? superDoctorApi.updatePsychSupport(currentId, payload)
        : superDoctorApi.createPsychSupport(payload);
    },

    onMutate: async () => {
      toast.loading("جاري الحفظ...");

      await queryClient.cancelQueries(HEALTH_QUERY_KEY);

      const previousData = queryClient.getQueryData(HEALTH_QUERY_KEY);

      // 🔥 Optimistic create فقط في حالة الإضافة
      if (!isEditing) {
        const tempItem = {
          id: `temp-${Date.now()}`,
          ...formData,
          created_at: new Date().toISOString(),
          created_by: user?.name || "أنت",
          image: selectedFile ? URL.createObjectURL(selectedFile) : null,
        };

        queryClient.setQueryData(HEALTH_QUERY_KEY, (old) => {
          if (!old) return old;

          if (contentType === "medical") {
            return {
              ...old,
              advices: [tempItem, ...old.advices],
            };
          }

          return {
            ...old,
            psychSupports: [tempItem, ...old.psychSupports],
          };
        });
      }

      return { previousData };
    },

    onError: (err, variables, context) => {
      toast.dismiss();

      if (context?.previousData) {
        queryClient.setQueryData(HEALTH_QUERY_KEY, context.previousData);
      }

      toast.error("حدث خطأ ❌");
    },

    onSuccess: () => {
      toast.dismiss();
      toast.success("تم الحفظ بنجاح ✅");

      queryClient.invalidateQueries(HEALTH_QUERY_KEY);
      setIsModalOpen(false);
    },
  });

  // 🔹 DELETE (Optimistic)
  // ========================
  const deleteMutation = useMutation({
    mutationFn: ({ id, type }) => {
      return type === "medical"
        ? superDoctorApi.deleteAdvice(id)
        : superDoctorApi.deletePsychSupport(id);
    },

    onMutate: async ({ id, type }) => {
      await queryClient.cancelQueries(HEALTH_QUERY_KEY);

      const previousData = queryClient.getQueryData(HEALTH_QUERY_KEY);

      queryClient.setQueryData(HEALTH_QUERY_KEY, (old) => {
        if (!old || !old.advices || !old.psychSupports) return old;
        return {
          ...old,
          advices:
            type === "medical"
              ? old.advices.filter((i) => i.id !== id)
              : old.advices,
          psychSupports:
            type === "psychological"
              ? old.psychSupports.filter((i) => i.id !== id)
              : old.psychSupports,
        };
      });

      toast.loading("جاري الحذف...");

      return { previousData };
    },

    onError: (err, variables, context) => {
      toast.dismiss();

      if (context?.previousData) {
        queryClient.setQueryData(HEALTH_QUERY_KEY, context.previousData);
      }

      toast.error("فشل الحذف ❌");
    },

    onSuccess: () => {
      toast.dismiss();
      toast.success("تم الحذف بنجاح ✅");
    },

    onSettled: () => {
      queryClient.invalidateQueries(HEALTH_QUERY_KEY);
    },
  });

  // 🔹 ACTIONS
  // ========================
  const handleOpenAddModal = () => {
    setIsEditing(false);
    setFormData({ title: "", content: "" });
    setSelectedFile(null);
    setContentType(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (item, type) => {
    setIsEditing(true);
    setCurrentId(item.id);
    setFormData({ title: item.title, content: item.content });
    setContentType(type);
    setSelectedFile(null);
    setIsModalOpen(true);
    };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await saveMutation.mutateAsync();
  };

  const confirmDelete = async (id, type) => {
    await deleteMutation.mutateAsync({ id, type });
  };

  // 🔹 RETURN
  // ========================
  return {
    state: {
      advices,
      psychSupports,
      loading: isLoading,
      actionLoading:
      saveMutation.isPending || deleteMutation.isPending,
      activeTab,
      isModalOpen,
      contentType,
      isEditing,
      formData,
      selectedFile,
    },

    actions: {
      setActiveTab,
      handleOpenAddModal,
      handleOpenEditModal,
      handleSubmit,
      confirmDelete,
      setFormData,
      setSelectedFile,
      setIsModalOpen,
      setContentType,
    },
  };
}