import { useState } from "react";
import { UserPlus } from "lucide-react";
import AddPatientDialog from "./AddPatient/AddPatientDialog";

export default function PatientHeader(setPatients) {
  const [openDialog, setOpenDialog] = useState(false);
   
 const handleAdd = () => {
    setOpenDialog(true);
  };


  return (
    <>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-[#1E2A4A]">
            إدارة المرضى
          </h1>

          <p className="text-gray-500 mt-1">
            الرئيسية / إدارة المرضى
          </p>
        </div>

        <button
          onClick={() => setOpenDialog(true)}
          className="
            bg-[#2563EB]
            hover:bg-[#1D4ED8]
            text-white
            px-6
            py-3
            rounded-xl
            flex
            items-center
            gap-2
            shadow-lg
            transition"
        >
          <UserPlus size={20} />
          إضافة مريض
        </button>
      </div>

       <AddPatientDialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        mode="create"
      />
    </>

  );
}