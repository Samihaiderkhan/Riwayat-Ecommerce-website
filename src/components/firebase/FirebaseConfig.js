import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";


const firebaseConfig = {
  apiKey: "AIzaSyCp9VcvWX2jhWl6h6oaxv-8GJs77AFM7c0", 
  authDomain: "webapp-7dde1.firebaseapp.com",
  projectId: "webapp-7dde1",
  storageBucket: "ebapp-7dde1.firebasestorage.app",
  messagingSenderId: "706353775468",
  appId: "1:706353775468:web:46de126b6f698fcb02e949"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);