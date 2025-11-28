
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import storage from '@react-native-firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyBph-KlOk0k6Gk4Or4zcVvz3TWlIq5h0EA",
  authDomain: "joylify-eb72f.firebaseapp.com",
  projectId: "joylify-eb72f",
  storageBucket: "joylify-eb72f.firebasestorage.app",
  messagingSenderId: "824230985709",
  appId: "1:824230985709:web:3705dda1afdd9b626131e4",
  measurementId: "G-HDY0P2TRX2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export { auth, firestore, storage };
export default app;