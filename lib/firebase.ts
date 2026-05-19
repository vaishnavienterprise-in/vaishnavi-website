import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBfeU5esRXkMRbgXyhVVvueqVYUONRwYEA",
  authDomain: "vaishnavi-enterprise-crm.firebaseapp.com",
  projectId: "vaishnavi-enterprise-crm",
  storageBucket: "vaishnavi-enterprise-crm.firebasestorage.app",
  messagingSenderId: "446158737883",
  appId: "1:446158737883:web:f62e31955bb6c1cc9517fe",
  measurementId: "G-58J1HWJF4Z"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
