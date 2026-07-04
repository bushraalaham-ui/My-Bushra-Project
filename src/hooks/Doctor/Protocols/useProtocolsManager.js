import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { doctorApi } from '../../../api/doctorApi'; 
import { toast } from 'react-hot-toast';

export const useProtocolsManager = () => {
  const queryClient = useQueryClient();

  const protocolsQuery = useQuery({
    queryKey: ['protocols'],
    queryFn: doctorApi.getAllProtocolwithDrugs,
    select: (res) => res.data || [],
  });

  const createProtocol = useMutation({
    mutationFn: doctorApi.storeProtocol,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['protocols'] });
      toast.success('تمت إضافة البروتوكول بنجاح');
    }
  });

  const updateProtocol = useMutation({
    mutationFn: ({ id, data }) => doctorApi.updateProtocol(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['protocols'] });
      toast.success('تم تعديل البروتوكول بنجاح');
    }
  });

  const deleteProtocol = useMutation({
    mutationFn: doctorApi.deleteProtocol,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['protocols'] });
      toast.success('تم حذف البروتوكول بنجاح');
    }
  });

  const createDrug = useMutation({
    mutationFn: doctorApi.storeDrug,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['protocols'] }); 
      toast.success('تمت إضافة الدواء بنجاح');
    }
  });

  const updateDrug = useMutation({
    mutationFn: ({ id, data }) => doctorApi.updateDrug(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['protocols'] });
      toast.success('تم تعديل الدواء بنجاح');
    }
  });

  const deleteDrug = useMutation({
    mutationFn: doctorApi.deleteDrug,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['protocols'] });
      toast.success('تم حذف الدواء بنجاح');
    }
  });

  return {
    protocols: protocolsQuery.data || [],
    isLoading: protocolsQuery.isLoading,
    
    createProtocol: createProtocol.mutateAsync,
    updateProtocol: updateProtocol.mutateAsync,
    deleteProtocol: deleteProtocol.mutateAsync,
    
    createDrug: createDrug.mutateAsync,
    updateDrug: updateDrug.mutateAsync,
    deleteDrug: deleteDrug.mutateAsync,
    
    isActionLoading: 
      createProtocol.isPending || updateProtocol.isPending || deleteProtocol.isPending ||
      createDrug.isPending || updateDrug.isPending || deleteDrug.isPending
  };
};