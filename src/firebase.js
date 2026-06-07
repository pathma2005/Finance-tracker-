
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore, doc, setDoc } from "firebase/firestore";
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY || "AIzaSyBStDgKCiHMrGneSjfCZ_z8Yo9SmHiDS10",
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN || "finacal-tracker.firebaseapp.com",
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID || "finacal-tracker",
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET || "finacal-tracker.firebasestorage.app",
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID || "647254326216",
  appId: process.env.REACT_APP_FIREBASE_APP_ID || "1:647254326216:web:b86d76f0357263c9581efd",
  measurementId: process.env.REACT_APP_FIREBASE_MEASUREMENT_ID || "G-FJ9BZ90X9L"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
// Optional: forces account chooser / consent prompt.
// (Does not affect sign-in mechanics.)
provider.setCustomParameters({ prompt: "select_account" });

export { db, auth, provider, doc, setDoc };

