import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage"; 

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDVCWSkAXSiX0nrSc4-xmF6xph9D5hIPxo",
  authDomain: "tiny-mini-45b5b.firebaseapp.com",
  projectId: "tiny-mini-45b5b",
  storageBucket: "tiny-mini-45b5b.appspot.com", // ← DIBENARKAN
  messagingSenderId: "1052080250201",
  appId: "1:1052080250201:web:691286568e0b81b13f0048"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
