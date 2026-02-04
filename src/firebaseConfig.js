// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
const firebaseConfig = {
  apiKey: "AIzaSyBaPfH4sONhwe8dF3iHPUm2i_L-IPYteNA",
  authDomain: "todos-cd994.firebaseapp.com",
  databaseURL: "https://todos-cd994-default-rtdb.firebaseio.com",
  projectId: "todos-cd994",
  storageBucket: "todos-cd994.firebasestorage.app",
  messagingSenderId: "277271900257",
  appId: "1:277271900257:web:7573bed5ad8cb85a057a20"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export default firebaseConfig