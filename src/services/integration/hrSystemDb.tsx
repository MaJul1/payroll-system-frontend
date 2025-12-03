import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCkd-grdHPEeAUJ_o7WfqA6o2ZRAMOaTQY",
  authDomain: "hrmis-29ebe.firebaseapp.com",
  projectId: "hrmis-29ebe",
  storageBucket: "hrmis-29ebe.firebasestorage.app",
  messagingSenderId: "1059582715714",
  appId: "1:1059582715714:web:7021acbee4d3ad055a8adb",
  // measurementId: "G-JPB2MW08N1" // Optional: remove if not using Analytics
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore
const db = getFirestore(app);

// Export the database instance to use throughout your app
export { db };