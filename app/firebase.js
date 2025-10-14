// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC-CmV_Zx0MHb0Bw2ibbtuGrzldNCYqoRY",
  authDomain: "nextjs-auth-project-4d0cd.firebaseapp.com",
  projectId: "nextjs-auth-project-4d0cd",
  storageBucket: "nextjs-auth-project-4d0cd.firebasestorage.app",
  messagingSenderId: "503159100245",
  appId: "1:503159100245:web:0fa391d8fc613b538555dc"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
