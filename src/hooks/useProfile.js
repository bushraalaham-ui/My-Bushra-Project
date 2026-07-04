import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { authApi } from '../api/authApi'; 
import { toast } from 'react-hot-toast';

export function useProfile() {
  const queryClient = useQueryClient();
  const profileQuery = useQuery({
    queryKey: ['user-profile'],
    queryFn: authApi.getProfile,
    staleTime: 1000 * 60 * 5,
  });

  const updateMutation = useMutation({
    mutationFn: authApi.updateProfile,
   onSuccess: () => {
  toast.success("تم تحديث معلوماتك بنجاح");
  queryClient.invalidateQueries({ queryKey: ['user-profile'] });
},

    onError: (error) => {
      console.error("Update profile failed", error);
      toast.error("فشل تحديث البيانات");
    }
  });

  return {
    profile: profileQuery.data,
    isLoading: profileQuery.isLoading,
    isError: profileQuery.isError,

    updateProfile: updateMutation.mutate,
    isUpdating: updateMutation.isPending 
  };
}