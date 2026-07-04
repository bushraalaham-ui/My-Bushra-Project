import { useState } from 'react';
import toast from 'react-hot-toast';
import { useDialog } from '../../../shared/DialogContext';
import { useSchedulesManager } from './useSchedulesManager';

export function useSchedulesController() {
  const { openDialog } = useDialog();
  const { state: apiState, actions: apiActions } = useSchedulesManager();

  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isSlotsModalOpen, setIsSlotsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add'); 
  const [currentShift, setCurrentShift] = useState({ 
    id: null, date: '', start_time: '', end_time: '', slot_duration: 15 
  });

  const openFormModal = (mode, shift = null, e = null) => {
    if (e) e.stopPropagation();
    setModalMode(mode);
    setCurrentShift(mode === 'edit' && shift ? { ...shift } : { id: null, date: '', start_time: '', end_time: '', slot_duration: 15 });
    setIsFormModalOpen(true);
  };

  const openSlotsModal = (shift) => {
    apiActions.openSlots(shift);
    setIsSlotsModalOpen(true);
  };

  const closeFormModal = () => setIsFormModalOpen(false);
  const closeSlotsModal = () => setIsSlotsModalOpen(false);

  const handleDeleteShift = (e, scheduleId) => {
    if (e) e.stopPropagation();
    openDialog({
      title: "حذف الدوام",
      message: "هل أنت متأكد من حذف هذا الدوام بالكامل؟ سيتم إلغاء كافة المواعيد.",
      type: "danger",
      confirmText: "حذف نهائياً",
      cancelText: "إلغاء",
      onConfirm: () => {
        apiActions.deleteSchedule(scheduleId);
        if (apiState.selectedSchedule?.id === scheduleId) setIsSlotsModalOpen(false);
      }
    });
  };

  const handleSaveShift = async () => {
    if (!currentShift.date || !currentShift.start_time || !currentShift.end_time) {
      toast.error('يرجى تعبئة كافة الحقول الأساسية');
      return;
    }
    await apiActions.saveSchedule(modalMode, currentShift);
    setIsFormModalOpen(false);
  };

  return {
    state: {
      ...apiState, 
      isFormModalOpen,
      isSlotsModalOpen,
      modalMode,
      currentShift,
    },
    actions: {
      setViewType: apiActions.setViewType,
      openFormModal,
      openSlotsModal,
      closeFormModal,
      closeSlotsModal,
      handleDeleteShift,
      handleSaveShift,
      setCurrentShift
    }
  };
}