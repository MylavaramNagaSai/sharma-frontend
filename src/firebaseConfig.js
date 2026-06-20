// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// --- WE ADD THESE THREE IMPORTS FOR YOUR DASHBOARD ---
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDUjHagRV2VR1UTHjg-Dn_LXIn99P91I24",
  authDomain: "sharma-soft-skills.firebaseapp.com",
  projectId: "sharma-soft-skills",
  storageBucket: "sharma-soft-skills.firebasestorage.app",
  messagingSenderId: "814572372898",
  appId: "1:814572372898:web:47c0b99a15a3d6ec3e68fb",
  measurementId: "G-BWF0HHK2YV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// --- WE EXPORT THESE SO YOUR ADMIN LOGIN & DASHBOARD CAN USE THEM ---
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);