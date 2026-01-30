// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth'; 
import { getFirestore } from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyABIQdSg8J15uJxTksgMZ3xSlEnn1FY7u4",
  authDomain: "fitness-app-c92cf.firebaseapp.com",
  projectId: "fitness-app-c92cf",
  storageBucket: "fitness-app-c92cf.firebasestorage.app",
  messagingSenderId: "883381911108",
  appId: "1:883381911108:web:c8a193dfbbab01c6264611",
  measurementId: "G-00M1FMZF49"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);