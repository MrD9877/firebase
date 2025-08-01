"use client";
import { initializeApp } from "firebase/app";
import { getAuth, connectAuthEmulator, setPersistence, browserLocalPersistence } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB-o3rBF_cOs_y8l39J8t4XkAVTPJrUoGQ",
  authDomain: "test-871c8.firebaseapp.com",
  projectId: "test-871c8",
  storageBucket: "test-871c8.firebasestorage.app",
  messagingSenderId: "56089331460",
  appId: "1:56089331460:web:7f35ed4cd5590839637251",
  measurementId: "G-8DB4N0E948",
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
auth.languageCode = "it";
setPersistence(auth, browserLocalPersistence);
