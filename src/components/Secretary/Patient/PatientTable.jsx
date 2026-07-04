import { useState } from "react";
import { Eye, Pencil, Trash2 } from "lucide-react";
import Swal from "sweetalert2";
import AddPatientDialog from "./AddPatient/AddPatientDialog";
const initialPatients = [
  {
    id: 1,
    name: "أحمد محمد العتيبي",
    national: "102345678",
    phone: "+966 50 123 4567",
    age: 32,
    gender: "ذكر",
    doctor: "د. محمد السبيعي",
    status: "نشط",
  },
  {
    id: 2,
    name: "سارة عبدالله الحربي",
    national: "102345679",
    phone: "+966 55 987 6543",
    age: 28,
    gender: "أنثى",
    doctor: "د. نورة الشهري",
    status: "نشط",
  },
  {
    id: 3,
    name: "خالد علي القحطاني",
    national: "102345680",
    phone: "+966 54 765 4321",
    age: 41,
    gender: "ذكر",
    doctor: "د. أحمد الغامدي",
    status: "قيد المراجعة",
  },
  {
    id: 4,
    name: "ريم صالح المطيري",
    national: "102345681",
    phone: "+966 53 222 1111",
    age: 24,
    gender: "أنثى",
    doctor: "د. محمد السبيعي",
    status: "نشط",
  },
];

export default function PatientTable({
  searchName,
  selectedDoctor,
}) {
const [patients, setPatients] = useState(initialPatients);

const [openDialog, setOpenDialog] = useState(false);
const [selectedPatient, setSelectedPatient] = useState(null);
const [mode, setMode] = useState("create");


 // ➕ إضافة
const handleAdd = () => {
  setMode("create");
  setSelectedPatient(null);
  setOpenDialog(true);
};

// ✏️ تعديل
const handleEdit = (patient) => {
  setMode("edit");
  setSelectedPatient(patient);
  setOpenDialog(true);
};

  const handleDelete = (id) => {
    Swal.fire({
      title: "حذف المريض",
      text: "هل أنت متأكد من حذف هذا المريض؟",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "نعم، احذف",
      cancelButtonText: "إلغاء",
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#6b7280",
      reverseButtons: true,
    }).then((result) => {
      if (result.isConfirmed) {
        setPatients((prev) =>
          prev.filter((patient) => patient.id !== id)
        );

        Swal.fire({
          icon: "success",
          title: "تم الحذف",
          text: "تم حذف المريض بنجاح",
          timer: 1500,
          showConfirmButton: false,
        });
      }
    });
  };
const filteredPatients = patients.filter((patient) => {
  const matchesName = patient.name
    .toLowerCase()
    .includes(searchName.toLowerCase());

  const matchesDoctor =
    selectedDoctor === "" ||
    selectedDoctor === "الطبيب" ||
    patient.doctor === selectedDoctor;

  return matchesName && matchesDoctor;
});
  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">

      <table className="w-full text-center">

        <thead className="bg-gray-50">
          <tr className="h-14">
            <th>#</th>
            <th>اسم المريض</th>
            <th>رقم الهوية</th>
            <th>الجوال</th>
            <th>العمر</th>
            <th>الجنس</th>
            <th>الطبيب</th>
            <th>الحالة</th>
            <th>الإجراءات</th>
          </tr>
        </thead>

        <tbody>

         {filteredPatients.map((patient) => (

            <tr
              key={patient.id}
              className="border-t h-16 hover:bg-gray-50"
            >

              <td>{patient.id}</td>

              <td>{patient.name}</td>

              <td>{patient.national}</td>

              <td>{patient.phone}</td>

              <td>{patient.age}</td>

              <td>{patient.gender}</td>

              <td>{patient.doctor}</td>

              <td>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    patient.status === "نشط"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {patient.status}
                </span>
              </td>

              <td>

                <div className="flex justify-center gap-3">

                  <Eye
                    size={18}
                    className="text-blue-600 cursor-pointer hover:scale-110 transition"
                  />

                  <Pencil
  size={18}
  className="text-amber-500 cursor-pointer hover:scale-110 transition"
  onClick={() => handleEdit(patient)}
/>

                  <Trash2
                    size={18}
                    className="text-red-500 cursor-pointer hover:scale-110 transition"
                    onClick={() => handleDelete(patient.id)}
                  />

                </div>

              </td>

            </tr>

          ))}

        </tbody>

      </table>
     <AddPatientDialog
  open={openDialog}
  onClose={() => setOpenDialog(false)}
  patient={selectedPatient}
  mode={mode}
/>

    </div>
  );
}