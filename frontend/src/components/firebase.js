// src/firebase-config.js

import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCS279TJpacUJZ_3fN1ZdsPU9C0K-2wEI0",
  authDomain: "question-paper-dd406.firebaseapp.com",
  projectId: "question-paper-dd406",
  storageBucket: "question-paper-dd406.firebasestorage.app",
  messagingSenderId: "283445275710",
  appId: "1:283445275710:web:aed1fdf43300cadf76f56f",
  measurementId: "G-8HM6T530DL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Get Firebase instances
const auth = getAuth(app);
const db = getFirestore(app);

// Export Firebase Auth methods and Firestore
export { auth, db, signInWithEmailAndPassword };
