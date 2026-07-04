import { useState } from "react";
import PatientFilters from "./PatientFilters";
import PatientTable from "./PatientTable";

export default function PatientPage() {
  const [searchName, setSearchName] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState("");

  return (
    <div>
      <PatientFilters
        searchName={searchName}
        setSearchName={setSearchName}
        selectedDoctor={selectedDoctor}
        setSelectedDoctor={setSelectedDoctor}
      />

      <PatientTable
        searchName={searchName}
        selectedDoctor={selectedDoctor}
      />
    </div>
  );
}