import { addDoc, collection, getDocs, serverTimestamp, deleteDoc, doc } from "firebase/firestore";
import { auth, googleProvider } from "../firebase";
import { signInWithPopup, signOut } from "firebase/auth";
import { db } from "../firebase";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "../hooks/useAuth";

export default function Home() {
  const nav = useNavigate();
  const user = useAuth();
  const [id, setId] = useState("");
  const [rooms, setRooms] = useState([]);

  const createRoom = async () => {
    const docRef = await addDoc(collection(db, "rooms"), {
      mapUrl: "",
      gm: user ? user.displayName : "匿名GM",
      createdAt: serverTimestamp()
    });
    nav("/room/" + docRef.id);
  };

  const fetchRooms = async () => {
    const snapshot = await getDocs(collection(db, "rooms"));
    const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    setRooms(list);
  };

  const deleteRoom = async (roomId) => {
    if (!window.confirm(`ルーム ${roomId} を本当に削除しますか？`)) return;
    await deleteDoc(doc(db, "rooms", roomId));
    fetchRooms();
  };

  useEffect(() => { fetchRooms(); }, []);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "100vh", backgroundColor: "#121212", color: "#eee", padding: 20 }}>
      
      <h1 style={{ marginBottom: 40, color: "#bb86fc" }}>TRPG ルーム</h1>

      {/* ログイン・ログアウト */}
      {!user ? (
        <button onClick={async () => await signInWithPopup(auth, googleProvider)} style={{ marginBottom: 20, padding: "8px 16px", borderRadius: 8, backgroundColor: "#4285F4", color: "#fff" }}>
          Googleでログイン
        </button>
      ) : (
        <div style={{ marginBottom: 20, display: "flex", alignItems: "center", gap: 10 }}>
          <img src={user.photoURL} alt={user.displayName} style={{ width: 32, borderRadius: "50%" }} />
          <span>{user.displayName}</span>
          <button onClick={() => signOut(auth)} style={{ padding: "4px 8px", borderRadius: 6, backgroundColor: "#cf6679", color: "#fff" }}>ログアウト</button>
        </div>
      )}

      <div style={{ backgroundColor: "#1f1f1f", padding: 30, borderRadius: 15, display: "flex", flexDirection: "column", gap: 20, width: "100%", maxWidth: 400 }}>
        <button onClick={createRoom} style={{ padding: "12px 20px", borderRadius: 8, border: "none", backgroundColor: "#bb86fc", color: "#121212", fontWeight: 600, cursor: "pointer" }}>ルーム作成</button>

        <input placeholder="ルームIDを入力" value={id} onChange={e => setId(e.target.value)} style={{ padding: "10px 15px", borderRadius: 8, border: "1px solid #444", backgroundColor: "#2a2a2a", color: "#eee", fontSize: 16 }} />
        <button onClick={() => nav("/room/" + id)} style={{ padding: "12px 20px", borderRadius: 8, border: "none", backgroundColor: "#03dac6", color: "#121212", fontWeight: 600, cursor: "pointer" }}>入室</button>

        {rooms.length > 0 && (
          <>
            <hr style={{ border: "0.5px solid #333" }} />
            <h3 style={{ color: "#bb86fc" }}>作成済みルーム一覧</h3>
            <ul style={{ listStyle: "none", padding: 0 }}>
              {rooms.map(r => (
                <li key={r.id} style={{ marginBottom: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ color: "#eee", wordBreak: "break-all" }}>{r.id}</span>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button onClick={() => nav("/room/" + r.id)} style={{ padding: "6px 12px", borderRadius: 6, border: "none", backgroundColor: "#03dac6", color: "#121212", fontWeight: 600 }}>入室</button>
                    <button onClick={() => deleteRoom(r.id)} style={{ padding: "6px 12px", borderRadius: 6, border: "none", backgroundColor: "#cf6679", color: "#121212", fontWeight: 600 }}>削除</button>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
