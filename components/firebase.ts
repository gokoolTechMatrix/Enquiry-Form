// Firebase client setup for Next.js (robust, supports SSR and client)
import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/firestore';
import 'firebase/compat/storage';

const firebaseConfig = {
  apiKey: "AIzaSyBRm7QlbivJEawLYatvR7WavT5c0-eOOCU",
  authDomain: "edueron-a0ce0.firebaseapp.com",
  projectId: "edueron-a0ce0",
  storageBucket: "edueron-a0ce0.appspot.com",
  messagingSenderId: "769565037918",
  appId: "1:769565037918:web:cd5f824e76411f92ed6bcf",
  measurementId: "G-233VLEGR8E"
};

// Initialize Firebase
let app: firebase.app.App;
if (!firebase.apps.length) {
  app = firebase.initializeApp(firebaseConfig);
} else {
  app = firebase.app();
}

const auth = firebase.auth();
const db = firebase.firestore();
const storage = firebase.storage();

export { app, auth, db, storage };
