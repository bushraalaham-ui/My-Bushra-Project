import { useState } from "react";
import MedicalHeader from "../../components/Secretary/MedicalRecords/MedicalHeader";
import MedicalGrid from "../../components/Secretary/MedicalRecords/MedicalGrid";
import MedicalDetailsDialog from "../../components/Secretary/MedicalRecords/MedicalDetailsDialog";
import MedicalTestsDialog from "../../components/Secretary/MedicalRecords/MedicalTestsDialog";
import MedicalCreateDialog from "../../components/Secretary/MedicalRecords/MedicalCreateDialog";
export function MedicalRecords() {
  const [search, setSearch] = useState("");
  const [openDetails, setOpenDetails] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);
const [openTests, setOpenTests] = useState(false);
const [openCreate, setOpenCreate] = useState(false);
  const patients = [
    { id: 1, name: "أحمد", national: "123", doctor: "د. محمد", lastVisit: "2026-06-20", status: "نشط", tests: 3 },
    { id: 2, name: "سارة", national: "456", doctor: "د. نورة", lastVisit: "2026-06-18", status: "نشط", tests: 1 },
    { id: 3, name: "أحمد", national: "123", doctor: "د. محمد", lastVisit: "2026-06-20", status: "نشط", tests: 3 },
    { id: 4, name: "سارة", national: "456", doctor: "د. نورة", lastVisit: "2026-06-18", status: "نشط", tests: 1 },
    { id: 5, name: "أحمد", national: "123", doctor: "د. محمد", lastVisit: "2026-06-20", status: "نشط", tests: 3 },
    { id: 6, name: "سارة", national: "456", doctor: "د. نورة", lastVisit: "2026-06-18", status: "نشط", tests: 1 },
  ];

  const filtered = patients.filter(
    (p) =>
      p.name.includes(search) || p.national.includes(search)
  );

  return (
    <div className="p-6 bg-[#F6F8FC] min-h-screen">

   <MedicalHeader
  search={search}
  setSearch={setSearch}
  onOpenCreate={() => setOpenCreate(true)}
/>

     <MedicalGrid
  patients={filtered}
  onOpen={(p) => {
    setSelectedPatient(p);
    setOpenDetails(true);
  }}
  onOpenTests={(p) => {
    setSelectedPatient(p);
    setOpenTests(true);
  }}
/>

      <MedicalDetailsDialog
        open={openDetails}
        onClose={() => setOpenDetails(false)}
        patient={selectedPatient}
      />
<MedicalTestsDialog
  open={openTests}
  onClose={() => setOpenTests(false)}
  patient={selectedPatient}
/>
<MedicalCreateDialog
  open={openCreate}
  onClose={() => setOpenCreate(false)}
/>
    </div>
  );
}