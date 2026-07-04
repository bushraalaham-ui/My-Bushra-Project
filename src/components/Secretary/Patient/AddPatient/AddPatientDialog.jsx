import { useState, useEffect } from "react";
import StepperHeader from "./StepperHeader";
import PersonalInfoStep from "./PersonalInfoStep";
import ContactInfoStep from "./ContactInfoStep";
import MedicalInfoStep from "./MedicalInfoStep";
import StepButtons from "./StepButtons";

export default function AddPatientDialog({
  open,
  onClose,
  patient = null,
 mode = "create",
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

           <StepperHeader mode={mode} />

        {step === 1 && <PersonalInfoStep />}

        {step === 2 && <ContactInfoStep />}

        {step === 3 && <MedicalInfoStep />}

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