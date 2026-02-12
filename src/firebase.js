// Firebase初期化
import { initializeApp } from "firebase/app";

// Firestoreを使う
import { getFirestore } from "firebase/firestore";

// あなたのFirebase設定
const firebaseConfig = {
  apiKey: "AIzaSyCvTWhjE7Itd0gZ-W8-TGkPJ54zMWYYmhs",
  authDomain: "hutarisousa.firebaseapp.com",
  projectId: "hutarisousa",
  storageBucket: "hutarisousa.firebasestorage.app",
  messagingSenderId: "429220696644",
  appId: "1:429220696644:web:6caad7cdc446e3ac43a211"
};

// Firebase起動
const app = initializeApp(firebaseConfig);

// ★ Firestore作成＆export（超重要）
export const db = getFirestore(app);
