// Firebase Configuration for Shokher-Bazar (shoker-bazar-51f89)
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyA9jL0FulGgdoqdAmH2Y557vm8CWx6WYww",
  authDomain: "shoker-bazar-51f89.firebaseapp.com",
  projectId: "shoker-bazar-51f89",
  storageBucket: "shoker-bazar-51f89.firebasestorage.app",
  messagingSenderId: "983309892037",
  appId: "1:983309892037:web:83852b5cbef5233236f3ac",
  measurementId: "G-J2YTLQR9VZ",
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith('REPLACE_WITH_')
);

const app = isFirebaseConfigured ? initializeApp(firebaseConfig) : null;
export const db = app ? getFirestore(app) : null;
export const auth = app ? getAuth(app) : null;
export const storage = app ? getStorage(app) : null;
export default app;
