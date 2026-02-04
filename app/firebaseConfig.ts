import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

//TODO: extract to .env
const firebaseConfig = {
  apiKey: "AIzaSyDWEFkf1zwdlza_AHvkpN7D0zyfrx1TTRc",
  authDomain: "jump-assessment.firebaseapp.com",
  projectId: "jump-assessment",
  storageBucket: "jump-assessment.firebasestorage.app",
  messagingSenderId: "883565251862",
  appId: "1:883565251862:web:477ce51dc4558683d75437"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db= getFirestore(app);

export {db};