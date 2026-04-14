// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore"; // ← add this line

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCq5RZII2nUB-OKHcTsWf7PVHzHUEy7Eag",
  authDomain: "mzansibuilds-9461f.firebaseapp.com",
  projectId: "mzansibuilds-9461f",
  storageBucket: "mzansibuilds-9461f.firebasestorage.app",
  messagingSenderId: "433162413403",
  appId: "1:433162413403:web:12387edb1e76afc13ce67e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);