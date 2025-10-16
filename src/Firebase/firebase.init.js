// ✅ Import Firebase core and required services
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore"; // full Firestore SDK (not /lite)

// ⚠️ Replace with your actual Firebase project config
const firebaseConfig = {
  apiKey: "AIzaSyCLRc3XmtEiv79wlfTR3XEl2tTLd1wVhbE",
  authDomain: "email-pass-project-e184e.firebaseapp.com",
  projectId: "email-pass-project-e184e",
  storageBucket: "email-pass-project-e184e.firebasestorage.app",
  messagingSenderId: "818197644541",
  appId: "1:818197644541:web:9ff21e781bee6c21d2aa94",
};

// ✅ Initialize Firebase App
const app = initializeApp(firebaseConfig);

// ✅ Initialize Firebase Authentication
export const auth = getAuth(app);

// ✅ Initialize Firestore Database
export const db = getFirestore(app);
