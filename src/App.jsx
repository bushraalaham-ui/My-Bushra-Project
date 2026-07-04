import { RouterProvider } from 'react-router-dom';
import { medicalRouter } from '../src/routes/medicalRoutes';
import "./styles/index.css";
import { useEffect } from "react";
import { requestNotificationPermission, listenToNotifications } from "./NotificationsManager";

export default function App() {

useEffect(() => {
  // if (Notification.permission !== "granted") {
    requestNotificationPermission();
  // }
  listenToNotifications();
}, []);
  return (
    <div dir="rtl">
      <RouterProvider router={medicalRouter} />
    </div>
  );
}