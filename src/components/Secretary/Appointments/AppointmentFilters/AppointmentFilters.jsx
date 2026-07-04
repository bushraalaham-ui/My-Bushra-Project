import SearchPatient from "./SearchPatient";
import SearchDoctor from "./SearchDoctor";
//import DoctorSelect from "./DoctorSelect";
//import PatientSelect from "./PatientSelect";
import AppointmentStatusSelect from "./AppointmentStatusSelect";
import AppointmentDatePicker from "./AppointmentDatePicker";
import SortSelect from "./SortSelect";

export default function AppointmentFilters({
  sortBy,
  setSortBy,
   patientSearch,
  setPatientSearch,
  doctorSearch,
  setDoctorSearch,
   selectedDate,
  setSelectedDate,
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-7 gap-4 mb-8">

     <SearchPatient
  patientSearch={patientSearch}
  setPatientSearch={setPatientSearch}
/>

      <SearchDoctor
  doctorSearch={doctorSearch}
  setDoctorSearch={setDoctorSearch}
/>

      

      <AppointmentDatePicker
  selectedDate={selectedDate}
  setSelectedDate={setSelectedDate}
/>

      <SortSelect
  sortBy={sortBy}
  setSortBy={setSortBy}
/>

    </div>
  );
}