// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: process.env.FIREBASE,
  authDomain: "prastha-96b94.firebaseapp.com",
  projectId: "prastha-96b94",
  storageBucket: "prastha-96b94.firebasestorage.app",
  messagingSenderId: "1083468209046",
  appId: "1:1083468209046:web:beb6498e1e331642355bb7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);