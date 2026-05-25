import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDVRswxDp26qutB-UF7zt9DGaMlIyGr-g8",
  authDomain: "cookwiseai-63d98.firebaseapp.com",
  projectId: "cookwiseai-63d98",
  storageBucket: "cookwiseai-63d98.firebasestorage.app",
  messagingSenderId: "1021899104696",
  appId: "1:1021899104696:web:36d2286f5c775176b42f4d",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();