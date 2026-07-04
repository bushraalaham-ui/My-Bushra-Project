import CustomDatePicker from "../../CustomDatePicker";

export default function AppointmentDatePicker({
  selectedDate,
  setSelectedDate,
}) {
  return (
    <CustomDatePicker
      value={selectedDate}
      onChange={setSelectedDate}
      placeholder="  بحث حسب تاريخ الموعد"
    />
  );
}