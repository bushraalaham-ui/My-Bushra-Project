


import React, { useState } from "react";

import PatientHeader from "../../components/Secretary/Patient/PatientHeader";
import PatientFilters from "../../components/Secretary/Patient/PatientFilters";
import PatientTable from "../../components/Secretary/Patient/PatientTable";
export function PatientRegistration() {
   const [searchName, setSearchName] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState("");

  return (
    <div className="p-6 bg-[#f8fbff] min-h-screen">

      <PatientHeader />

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

export default PatientRegistration;