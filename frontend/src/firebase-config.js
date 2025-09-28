// src/firebase-config.js

import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyD3SN8W39ziYMUEiPS7Rb5p9s5qVrMrnBU",
    authDomain: "btech-question-paper-app.firebaseapp.com",
    projectId: "btech-question-paper-app",
    storageBucket: "btech-question-paper-app.appspot.com", // ✅ Fixed storageBucket URL
    messagingSenderId: "1088080222884",
    appId: "1:1088080222884:web:96eafd90eec40a081aa431"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Get Firebase instances
const auth = getAuth(app);
const db = getFirestore(app);

// Export Firebase Auth methods and Firestore
export { auth, db, signInWithEmailAndPassword };
