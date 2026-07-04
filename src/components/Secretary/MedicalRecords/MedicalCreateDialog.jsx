import { useState, useEffect } from "react";
import  StepButtons from "../Patient/AddPatient/StepButtons";
import ContactInfoMedicalRecord from "./ContactInfoMedicalRecord";
import MedicalInfoMedicalRecord from "./MedicalInfoMedicalRecord";
import PersonalMedicalrecordCreat from "../MedicalRecords/PersonalMedicalrecordcreat";
import CreatMedicalHeader from"./CreatMedicalHeader";

export default function MedicalCreateDialog({
  open,
  onClose,
  
}){
  const [step, setStep] = useState(1);
  // إعادة تعيين الخطوات عند الفتح
  useEffect(() => {
    if (open) setStep(1);
  }, [open]);


  if (!open) return null;

  const nextStep = () => {
    if (step < 3) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSave = () => {
    alert("سيتم ربط الحفظ مع الـ API لاحقاً");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

     <div className="bg-[#F6F8FC] w-[690px] rounded-[28px] shadow-2xl px-10 py-8">

           <CreatMedicalHeader  />

        {step === 1 && <PersonalMedicalrecordCreat />}

        {step === 2 && <ContactInfoMedicalRecord  />}

      
      <StepButtons
               step={step}
               onNext={nextStep}
               onBack={prevStep}
               onCancel={onClose}
               onSave={handleSave}
             />
       

      </div>

    </div>
  );
}