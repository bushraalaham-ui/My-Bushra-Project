import { useState, useMemo, useEffect } from 'react';
import toast from 'react-hot-toast';
import { useProtocolsManager } from './useProtocolsManager';
import { useDialog } from '../../../shared/DialogContext.jsx'; // 👈 ضعي المسار الصحيح لملف useDialog هنا

export function useProtocolsController() {
  const { 
    protocols, isLoading, isActionLoading, 
    createProtocol, updateProtocol, deleteProtocol,
    createDrug, updateDrug, deleteDrug
  } = useProtocolsManager();

  const { openDialog } = useDialog(); // 👈 استدعاء الهوك العام

  const [searchTerm, setSearchTerm] = useState('');
  
  // === النوافذ ===
  const [isProtocolFormOpen, setIsProtocolFormOpen] = useState(false);
  const [isProtocolViewOpen, setIsProtocolViewOpen] = useState(false);
  const [protocolMode, setProtocolMode] = useState('add');
  const [currentProtocol, setCurrentProtocol] = useState(null);

  const [isDrugFormOpen, setIsDrugFormOpen] = useState(false);
  const [drugMode, setDrugMode] = useState('add');
  const [currentDrug, setCurrentDrug] = useState(null);

  useEffect(() => {
    if (isProtocolViewOpen && currentProtocol && protocols) {
      const updated = protocols.find(p => p.id === currentProtocol.id);
      if (updated) setCurrentProtocol(updated);
    }
  }, [protocols, isProtocolViewOpen, currentProtocol?.id]);

  const filteredProtocols = useMemo(() => {
    if (!protocols) return [];
    return protocols.filter(p => 
      p.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.disease_type?.includes(searchTerm)
    );
  }, [protocols, searchTerm]);

  // ================= دوال البروتوكولات =================
  const openProtocolForm = (mode, protocol = null, e = null) => {
    if (e) e.stopPropagation();
    setProtocolMode(mode);
    setCurrentProtocol(protocol ? { ...protocol } : {
      name: '', disease_type: '', therapeutic_intent: 'curative', 
      cycle_length_days: '', administration_days: '', suggested_number_of_cycles: '',
      pre_medications: '', mandatory_tests: ''
    });
    setIsProtocolFormOpen(true);
  };

  const openProtocolView = (protocol) => {
    setCurrentProtocol(protocol);
    setIsProtocolViewOpen(true);
  };

  const saveProtocol = async () => {
    if (!currentProtocol.name || !currentProtocol.disease_type) {
      toast.error("يرجى تعبئة اسم البروتوكول ونوع المرض على الأقل.");
      return;
    }
    if (protocolMode === 'add') {
      await createProtocol(currentProtocol);
    } else {
      await updateProtocol({ id: currentProtocol.id, data: currentProtocol });
    }
    setIsProtocolFormOpen(false);
  };

  // 👈 دالة حذف البروتوكول باستخدام الـ Dialog الجاهز
  const requestDeleteProtocol = (e, protocol) => {
    e.stopPropagation();
    openDialog({
      title: "تأكيد الحذف",
      message: `هل أنت متأكد من رغبتك في حذف بروتوكول "${protocol.name}" بالكامل؟ لا يمكن التراجع عن هذا الإجراء.`,
      type: "danger",
      confirmText: "نعم، احذف",
      onConfirm: async () => {
        await deleteProtocol(protocol.id);
        // إذا كان البروتوكول المحذوف هو المفتوح حالياً، نغلق نافذة العرض
        if (currentProtocol?.id === protocol.id) setIsProtocolViewOpen(false);
      }
    });
  };

  // ================= دوال الأدوية =================
  const openDrugForm = (mode, drug = null) => {
    setDrugMode(mode);
    setCurrentDrug(drug ? { ...drug } : { name: '', dose: '', dose_basis: 'mg', route: 'Oral' });
    setIsDrugFormOpen(true);
  };

  const saveDrug = async () => {
    if (!currentDrug.name || !currentDrug.dose) {
      toast.error("يرجى تعبئة اسم الدواء والجرعة.");
      return;
    }
    const drugData = { ...currentDrug, protocol_id: currentProtocol.id };
    
    if (drugMode === 'add') {
      await createDrug(drugData);
    } else {
      await updateDrug({ id: currentDrug.id, data: drugData });
    }
    setIsDrugFormOpen(false);
  };

  // 👈 دالة حذف الدواء باستخدام الـ Dialog الجاهز
  const requestDeleteDrug = (drug) => {
    openDialog({
      title: "حذف الدواء",
      message: `هل تريد إزالة دواء "${drug.name}" من هذا البروتوكول؟`,
      type: "warning", // اخترت لوناً مختلفاً (أصفر) للدواء لتمييزه عن حذف البروتوكول الكامل
      confirmText: "حذف الدواء",
      onConfirm: async () => {
        await deleteDrug(drug.id);
      }
    });
  };

  return {
    state: {
      searchTerm, filteredProtocols, currentProtocol, currentDrug,
      isProtocolFormOpen, isProtocolViewOpen, isDrugFormOpen,
      protocolMode, drugMode, isLoading, isActionLoading
    },
    actions: {
      setSearchTerm, setCurrentProtocol, setCurrentDrug,
      openProtocolForm, openProtocolView, saveProtocol,
      closeProtocolForm: () => setIsProtocolFormOpen(false),
      closeProtocolView: () => setIsProtocolViewOpen(false),
      openDrugForm, saveDrug, 
      closeDrugForm: () => setIsDrugFormOpen(false),
      requestDeleteProtocol, requestDeleteDrug // 👈 تصدير دوال الحذف الجديدة
    }
  };
}