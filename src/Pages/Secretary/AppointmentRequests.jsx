import { useState } from "react";

import AppointmentHeader from "../../Components/Secretary/Appointments/AppointmentHeader";
import AppointmentFilters from "../../Components/Secretary/Appointments/AppointmentFilters/AppointmentFilters";
import AppointmentTabs from "../../Components/Secretary/Appointments/AppointmentTabs";
import AppointmentTable from "../../Components/Secretary/Appointments/AppointmentTable";
import AppointmentDialog from "../../Components/Secretary/Appointments/AppointmentDialog";
import AppointmentDetailsDialog from "../../Components/Secretary/Appointments/AppointmentDetailsDialog";

export  function AppointmentRequests() {
  const [openBookDialog, setOpenBookDialog] = useState(false);
  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);
const [activeTab, setActiveTab] = useState("الكل");
const [sortBy, setSortBy] = useState("");
const [patientSearch, setPatientSearch] = useState("");
const [doctorSearch, setDoctorSearch] = useState("");
const [selectedDate, setSelectedDate] = useState("");
  return (
    <div className="p-8 bg-gray-50 min-h-screen">

      <AppointmentHeader
        onBook={() => setOpenBookDialog(true)}
      />

    <AppointmentFilters
  sortBy={sortBy}
  setSortBy={setSortBy}
  patientSearch={patientSearch}
  setPatientSearch={setPatientSearch}
  doctorSearch={doctorSearch}
  setDoctorSearch={setDoctorSearch}
    selectedDate={selectedDate}
  setSelectedDate={setSelectedDate}
/>

      <AppointmentTabs
  activeTab={activeTab}
  onTabChange={setActiveTab}
/>

      <AppointmentTable
        onView={() => setOpenDetailsDialog(true)}
         activeTab={activeTab}
           sortBy={sortBy}
             patientSearch={patientSearch}
  doctorSearch={doctorSearch}
    selectedDate={selectedDate}
      />

      <AppointmentDialog
        open={openBookDialog}
        onClose={() => setOpenBookDialog(false)}
      />

      <AppointmentDetailsDialog
        open={openDetailsDialog}
        onClose={() => setOpenDetailsDialog(false)}
      />

    </div>
  );
}