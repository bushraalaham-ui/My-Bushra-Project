import {
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";
import Swal from "sweetalert2";
import { useState } from "react";
import EditAppointmentDialog from "./EditAppointmentDialog";
const initialAppointments  = [
  {
    id: 1,
    patient: "أحمد محمد",
    doctor: "د. محمد أحمد",
    date: "2021/2/1",
    time: "09:00",
    status: "مؤكد",
  },

  {
    id: 2,
    patient: "سارة علي",
    doctor: "د. خالد يوسف",
    date: "2022/3/1",
    time: "10:30",
    status: "مكتمل",
  },

  {
    id: 3,
    patient: "محمد سعيد",
    doctor: "د. فاطمة علي",
    date: "2033/4/30",
    time: "12:00",
    status: "ملغي",
  },
    {
    id: 4,
    patient: "أحمد محمد",
    doctor: "د. محمد أحمد",
    date: "2011/06/22",
    time: "09:00",
    status: "مؤكد",
  },

  {
    id: 5,
    patient: "سارة علي",
    doctor: "د. خالد يوسف",
    date: "2026/06/30",
    time: "10:30",
    status: "مكتمل",
  },

  {
    id: 6,
    patient: "محمد سعيد",
    doctor: "د. فاطمة علي",
    date: "2026/06/30",
    time: "12:00",
    status: "ملغي",
  },
];

const statusColor = {
  مؤكد: "bg-green-100 text-green-700",

  مكتمل: "bg-blue-100 text-blue-700",

  ملغي: "bg-red-100 text-red-700",

  معلق: "bg-yellow-100 text-yellow-700",

  مؤجل: "bg-purple-100 text-purple-700",
};

export default function AppointmentTable({
  onView,
  activeTab,
  sortBy,
  patientSearch,
  doctorSearch,
  selectedDate,
}) {
   const [appointments, setAppointments] = useState(initialAppointments );
const [editingAppointment, setEditingAppointment] = useState(null);
const [openEditDialog, setOpenEditDialog] = useState(false);
  const handleDelete = (id) => {
      Swal.fire({
        title: "حذف الموعد",
        text: "هل أنت متأكد من حذف هذا الموعد",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "نعم، احذف",
        cancelButtonText: "إلغاء",
        confirmButtonColor: "#dc2626",
        cancelButtonColor: "#6b7280",
        reverseButtons: true,
      }).then((result) => {
        if (result.isConfirmed) {
          setAppointments((prev) =>
  prev.filter((appointment) => appointment.id !== id)
);
  
          Swal.fire({
            icon: "success",
            title: "تم الحذف",
            text: "تم حذف الموعد بنجاح",
            timer: 1500,
            showConfirmButton: false,
          });
        }
      });
    };
    const handleStatusChange = (id, newStatus) => {
  setAppointments((prev) =>
    prev.map((appointment) =>
      appointment.id === id
        ? { ...appointment, status: newStatus }
        : appointment
    )
  );

  Swal.fire({
    icon: "success",
    title: "تم تحديث الحالة",
    text: `تم تغيير حالة الموعد إلى "${newStatus}"`,
    timer: 1500,
    showConfirmButton: false,
  });
};
const filteredAppointments = appointments.filter((appointment) => {
  const statusMatch =
    activeTab === "الكل" || appointment.status === activeTab;

  const patientMatch =
    appointment.patient
      .toLowerCase()
      .includes(patientSearch.toLowerCase());

  const doctorMatch =
    appointment.doctor
      .toLowerCase()
      .includes(doctorSearch.toLowerCase());
        const dateMatch =
    selectedDate === "" ||
    appointment.date.replace(/\//g, "-") === selectedDate;


  return statusMatch && patientMatch && doctorMatch && dateMatch;
});

 const sortedAppointments = [...filteredAppointments];

switch (sortBy) {
  case "الأحدث":
    sortedAppointments.sort(
      (a, b) =>
        new Date(`${b.date} ${b.time}`) -
        new Date(`${a.date} ${a.time}`)
    );
    break;

  case "الأقدم":
    sortedAppointments.sort(
      (a, b) =>
        new Date(`${a.date} ${a.time}`) -
        new Date(`${b.date} ${b.time}`)
    );
    break;

  case "اسم الطبيب":
    sortedAppointments.sort((a, b) =>
      a.doctor.localeCompare(b.doctor, "ar")
    );
    break;

  case "اسم المريض":
    sortedAppointments.sort((a, b) =>
      a.patient.localeCompare(b.patient, "ar")
    );
    break;

  case "الحالة":
    sortedAppointments.sort((a, b) =>
      a.status.localeCompare(b.status, "ar")
    );
    break;

  default:
    break;
}
  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden">

      <table className="w-full">

        <thead className="bg-gray-100">

          <tr>

            <th className="p-4">المريض</th>

            <th className="p-4">الطبيب</th>

            <th className="p-4">التاريخ</th>

            <th className="p-4">الوقت</th>

            <th className="p-4">الحالة</th>

            <th className="p-4">الإجراءات</th>

          </tr>

        </thead>

        <tbody>

          {sortedAppointments.map((appointment) => (

            <tr
              key={appointment.id}
              className="border-t hover:bg-gray-50"
            >

              <td className="p-4">{appointment.patient}</td>

              <td className="p-4">{appointment.doctor}</td>

              <td className="p-4">{appointment.date}</td>

              <td className="p-4">{appointment.time}</td>

             <td className="p-4">
  <select
    value={appointment.status}
    onChange={(e) =>
      handleStatusChange(appointment.id, e.target.value)
    }
    className={`px-3 py-2 rounded-lg text-sm border outline-none ${statusColor[appointment.status]}`}
  >
    <option value="مؤكد">مؤكد</option>
    <option value="معلق">معلق</option>
    <option value="مكتمل">مكتمل</option>
    <option value="ملغي">ملغي</option>
    <option value="مؤجل">مؤجل</option>
  </select>
</td>

              <td className="p-4">

                <div className="flex justify-center gap-3">

                  <Eye
  className="text-blue-600 cursor-pointer hover:scale-110 transition"
  size={18}
  onClick={onView}
/>

                  <Pencil
  className="text-green-600 cursor-pointer hover:scale-110 transition"
  size={18}
  onClick={() => {
    setEditingAppointment(appointment);
    setOpenEditDialog(true);
  }}
/>

                  <Trash2
                    className="text-red-600 cursor-pointer"
                    size={18}
                     onClick={() => handleDelete(appointment.id)}
                  />

                </div>

              </td>

            </tr>

          ))}

        </tbody>

      </table>
  {/* ⭐ هنا مكان الديالوق (مهم جدًا يكون تحت الجدول) */}
      {openEditDialog && (
        <EditAppointmentDialog
          open={openEditDialog}
          appointment={editingAppointment}
          onClose={() => setOpenEditDialog(false)}
          onSave={(updated) => {
            setAppointments((prev) =>
              prev.map((app) =>
                app.id === updated.id ? updated : app
              )
            );
            setOpenEditDialog(false);
          }}
        />
      )}
    </div>
  );
}