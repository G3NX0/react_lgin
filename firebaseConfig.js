// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC4EhPcsjl_p_eqgbsDQ1YHPdNiGUxBp4k",
  authDomain: "lk21-skinfa.firebaseapp.com",
  projectId: "lk21-skinfa",
  storageBucket: "lk21-skinfa.firebasestorage.app",
  messagingSenderId: "832002330002",
  appId: "1:832002330002:web:0908623a5ff0a47e73054b",
  measurementId: "G-87PTM34YP3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
