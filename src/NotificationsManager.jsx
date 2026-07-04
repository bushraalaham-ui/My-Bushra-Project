// import { getToken, onMessage } from "firebase/messaging";
// import { messaging } from "./firebase";

// export const requestPermission = async () => {
//   try {
//     const permission = await Notification.requestPermission();

//     if (permission !== "granted") {
//       console.warn("Permission denied ❌");
//       return;
//     }

//     const deviceToken = await getToken(messaging, {
//       vapidKey: "BPd09wng67lHOZrv-y2RPw1jPlZEZJZGLXq-afdcGp3B6IctYqMq2qIhQVZ7Wrbh9MA_595oDzFjiGAR5pqxCFU"
//     });

//     if (deviceToken) {
//       console.log("DEVICE TOKEN:", deviceToken);
//       await sendTokenToBackend(deviceToken);
//     }
//   } catch (error) {
//     console.error("Error in Notification Permission:", error);
//   }
// };

// const sendTokenToBackend = async (deviceToken) => {
//   // 1. جلب توكن تسجيل الدخول (السوبر طبيب) من التخزين المحلي
//   const userAuthToken = localStorage.getItem("token"); // تأكد أن هذا هو الاسم المستخدم لتخزين JWT/Sanctum

//   if (!userAuthToken) {
//     console.error("User not authenticated. Cannot save device token.");
//     return;
//   }

//   try {
//     const response = await fetch("http://127.0.0.1:8000/api/save-token", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         "Accept": "application/json",
//         // 2. إرسال الهوية لتجاوز شرط Auth::check() في الباك
//         "Authorization": `Bearer ${userAuthToken}` 
//       },
//       // 3. تغيير المفتاح ليكون 'token' كما هو مكتوب في كود الباك-أند
//       body: JSON.stringify({ token: deviceToken }) 
//     });

//     const data = await response.json();
//     if (response.ok) {
//       console.log("Token saved to backend successfully ✅", data);
//     } else {
//       console.error("Backend error:", data);
//     }
//   } catch (error) {
//     console.error("Fetch error:", error);
//   }
// };

// export const listenToNotifications = () => {
//   onMessage(messaging, (payload) => {
//     console.log("Foreground Notification:", payload);
//     // إظهار تنبيه أنيق
//     alert(`إشعار جديد: ${payload.notification.title}\n${payload.notification.body}`);
//   });
// };

//////////////////////////////////////////////


// import { getToken, onMessage } from "firebase/messaging";
// import { messaging } from "./firebase";

// export const requestNotificationPermission = async () => {
//   try {
//     // تسجيل Service Worker
//     const registration = await navigator.serviceWorker.register('/firebase-messaging-sw.js');

//     // طلب الإذن
//     const permission = await Notification.requestPermission();
//     if (permission !== "granted") return null;

//     // جلب التوكن
//     const token = await getToken(messaging, {
//       vapidKey: "BPd09wng67lHOZrv-y2RPw1jPlZEZJZGLXq-afdcGp3B6IctYqMq2qIhQVZ7Wrbh9MA_595oDzFjiGAR5pqxCFU",
//       serviceWorkerRegistration: registration
//     });

//     if (token) {
//       console.log("DEVICE TOKEN:", token);

//       // 🔥 إرسال إلى Laravel مباشرة (بدون auth حالياً)
//       await fetch("http://127.0.0.1:8000/api/save-token", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify({ token })
//       });

//       return token; // 🔥 مهم
//     }

//   } catch (error) {
//     console.error("Setup Error:", error);
//   }
// };

// export const onMessageListener = () => {
//   onMessage(messaging, (payload) => {
//     console.log("Notification:", payload);

//     alert(
//       payload.notification.title + "\n" +
//       payload.notification.body
//     );
//   });
// };


import { getToken, onMessage } from "firebase/messaging";
import { messaging } from "./firebase";

export const requestNotificationPermission = async () => {
  try {
    // 1. تسجيل Service Worker
    const registration = await navigator.serviceWorker.register(
      "/firebase-messaging-sw.js"
    );

    // 2. طلب الإذن
    const permission = await Notification.requestPermission();
    console.log("permission:", permission);
    if (permission !== "granted") {
      console.log("Permission denied ❌");
      return null;
    }

    // 3. جلب التوكن
    const token = await getToken(messaging, {
      vapidKey: "BPd09wng67lHOZrv-y2RPw1jPlZEZJZGLXq-afdcGp3B6IctYqMq2qIhQVZ7Wrbh9MA_595oDzFjiGAR5pqxCFU",
      serviceWorkerRegistration: registration,
    });

    if (token) {
      console.log("🔥 DEVICE TOKEN:", token);
      sessionStorage.setItem("guest_fcm_token", token);


// const oldToken = sessionStorage.getItem("guest_fcm_token");

// if (oldToken !== token) {
//   sessionStorage.setItem("guest_fcm_token", token);
// }
      return token;
    }

    return null;
  } catch (error) {
    console.error("Error getting token:", error);
    return null;
  }
};


export const listenToNotifications = () => {

//   onMessage(messaging, (payload) => {
//   const type = payload.data?.type;

//   if (type === "join_request") {
//     console.log("طلب جديد");
//   }

//   if (type === "approved") {
//     console.log("تم القبول");
//   }

//   if (type === "rejected") {
//     console.log("تم الرفض");
//   }
// });
  onMessage(messaging, (payload) => {
    console.log("🔔 Notification:", payload);
    alert(
      payload.notification.title + "\n" + payload.notification.body
    );
    toast(payload.notification.title)
  });
};



export const sendTokenToBackend = async (authToken) => {
  try {
    const deviceToken = sessionStorage.getItem("guest_fcm_token");

    if (!deviceToken) {
      console.log("❌ No token found");
      return;
    }

    await fetch("http://127.0.0.1:8000/api/save-token", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${authToken}`
      },
      body: JSON.stringify({
        token: deviceToken
      })
    });

    console.log("✅ Token linked to user");
  } catch (error) {
    console.error("Error sending token:", error);
  }
};