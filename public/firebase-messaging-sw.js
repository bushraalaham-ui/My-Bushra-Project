importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js');

const firebaseConfig = {
  apiKey: "AIzaSyB-0pBPPGuP4TODTS1n_txpj2d40hgBOIA",
  authDomain: "nour-fa3fc.firebaseapp.com",
  projectId: "nour-fa3fc",
  messagingSenderId: "779218772252",
  appId: "1:779218772252:web:0aed9c56455a79be1e5ad9",
};

firebase.initializeApp(firebaseConfig);
const messaging = firebase.messaging();

// هذا الجزء يضمن ظهور الإشعار حتى لو المتصفح مغلق
messaging.onBackgroundMessage((payload) => {
  console.log('[sw.js] Background message ', payload);
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/logo.png', // تأكدي من وجود أي صورة بهذا الاسم في public
  };
  self.registration.showNotification(notificationTitle, notificationOptions);
});