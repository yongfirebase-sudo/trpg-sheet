// Firebase初期化
import { initializeApp } from "firebase/app";

// Firestoreを使う
import { getFirestore } from "firebase/firestore";

// Firebase Authentication
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// あなたのFirebase設定
const firebaseConfig = {
  apiKey: "AIzaSyCvTWhjE7Itd0gZ-W8-TGkPJ54zMWYYmhs",
  authDomain: "hutarisousa.firebaseapp.com",
  projectId: "hutarisousa",
  storageBucket: "hutarisousa.appspot.com",
  messagingSenderId: "429220696644",
  appId: "1:429220696644:web:6caad7cdc446e3ac43a211"
};

// Firebase起動
const app = initializeApp(firebaseConfig);

// Firestore作成＆export
export const db = getFirestore(app);

// Authentication 作成＆export
export const auth = getAuth(app);

// Googleログイン用のプロバイダー
export const googleProvider = new GoogleAuthProvider();
