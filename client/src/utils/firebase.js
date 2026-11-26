
import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
} from "firebase/auth";

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyBsuR8k37rlMbF89qiZdmaoSAqM-4gm934",
  authDomain: "interviewiq-c304f.firebaseapp.com",
  projectId: "interviewiq-c304f",
  storageBucket: "interviewiq-c304f.firebasestorage.app",
  messagingSenderId: "1021234122641",
  appId: "1:1021234122641:web:d86b778f94629e3dec9430",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication
const auth = getAuth(app);

// Google Authentication Provider
const provider = new GoogleAuthProvider();

// Ask Google to show the account selection screen
provider.setCustomParameters({
  prompt: "select_account",
});

export { auth, provider };
