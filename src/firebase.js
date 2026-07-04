import { initializeApp } from "firebase/app";
import { getMessaging } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyB-0pBPPGuP4TODTS1n_txpj2d40hgBOIA",
  authDomain: "nour-fa3fc.firebaseapp.com",
  projectId: "nour-fa3fc",
  messagingSenderId: "779218772252",
  appId: "1:779218772252:web:0aed9c56455a79be1e5ad9",
};

const app = initializeApp(firebaseConfig);
export const messaging = getMessaging(app);