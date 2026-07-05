// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: "brainwave-builder.firebaseapp.com",
  projectId: "brainwave-builder",
  storageBucket: "brainwave-builder.firebasestorage.app",
  messagingSenderId: "961322557352",
  appId: "1:961322557352:web:9b623e95ab7a18027b479d",
  measurementId: "G-QKYDXMEV12"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);