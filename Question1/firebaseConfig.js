// firebase.config.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import Constants from 'expo-constants';


const firebaseConfig = {
  apiKey: Constants.expoConfig?.extra?.FIREBASE_API_KEY || "AIzaSyCWs0P8COpPF_UgT39PhlF4GqhdtaYntAQ",
  authDomain: Constants.expoConfig?.extra?.FIREBASE_AUTH_DOMAIN || "dsw2b-final-assessment.firebaseapp.com",
  projectId: Constants.expoConfig?.extra?.FIREBASE_PROJECT_ID || "dsw2b-final-assessment",
  storageBucket: Constants.expoConfig?.extra?.FIREBASE_STORAGE_BUCKET || "dsw2b-final-assessment.firebasestorage.app",
  messagingSenderId: Constants.expoConfig?.extra?.FIREBASE_MESSAGING_SENDER_ID || "608114230944",
  appId: Constants.expoConfig?.extra?.FIREBASE_APP_ID || "1:608114230944:web:12adc5b69823092d64abc5",
  measurementId: Constants.expoConfig?.extra?.FIREBASE_MEASUREMENT_ID || "G-5KG6PYD34V"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;