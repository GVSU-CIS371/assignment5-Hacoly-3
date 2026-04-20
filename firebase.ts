import { getFirestore } from "firebase/firestore";
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBq7wxx6_wfcdpQWnnd02E_Gr8W45ny_vU",
  authDomain: "cis371-beverageshop.firebaseapp.com",
  projectId: "cis371-beverageshop",
  storageBucket: "cis371-beverageshop.firebasestorage.app",
  messagingSenderId: "625867111355",
  appId: "1:625867111355:web:0e5793267d771c4f26a29e",
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { db, auth, googleProvider };
