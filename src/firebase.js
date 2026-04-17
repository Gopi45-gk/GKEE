import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAr-YOu4JfIE-K42zQinO7kNFvRPbVUMBk",
  authDomain: "gkee-20a65.firebaseapp.com",
  projectId: "gkee-20a65",
  storageBucket: "gkee-20a65.firebasestorage.app",
  messagingSenderId: "770868666372",
  appId: "1:770868666372:web:744b7b61b1709dee3e1551"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
