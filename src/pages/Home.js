import { addDoc, collection, getDocs, serverTimestamp, deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Home() {
  const nav = useNavigate();
  const [id, setId] = useState("");
  const [rooms, setRooms] = useState([]);

  // ルーム作成
  const createRoom = async () => {
    const docRef = await addDoc(collection(db, "rooms"), {
      mapUrl: "",
      gm: "",
      createdAt: serverTimestamp()
    });
    nav("/room/" + docRef.id);
  };

  // ルーム一覧取得
  const fetchRooms = async () => {
    const snapshot = await getDocs(collection(db, "rooms"));
    const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    setRooms(list);
  };

  // ルーム削除
  const deleteRoom = async (roomId) => {
    if (!window.confirm(`ルーム ${roomId} を本当に削除しますか？`)) return;
    await deleteDoc(doc(db, "rooms", roomId));
    fetchRooms(); // 削除後に一覧更新
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "100vh",
      backgroundColor: "#121212",
      fontFamily: "'Inter', sans-serif",
      padding: 20,
      color: "#eee"
    }}>
      <h1 style={{
        marginBottom: 40,
        color: "#bb86fc",
        textShadow: "0 2px 4px rgba(0,0,0,0.5)"
      }}>TRPG ルーム</h1>

      <div style={{
        backgroundColor: "#1f1f1f",
        padding: 30,
        borderRadius: 15,
        boxShadow: "0 4px 15px rgba(0,0,0,0.5)",
        display: "flex",
        flexDirection: "column",
        gap: 20,
        width: "100%",
        maxWidth: 400
      }}>
        {/* ルーム作成ボタン */}
        <button
          onClick={createRoom}
          style={{
            padding: "12px 20px",
            borderRadius: 8,
            border: "none",
            backgroundColor: "#bb86fc",
            color: "#121212",
            fontWeight: 600,
            cursor: "pointer",
            transition: "transform 0.2s, box-shadow 0.2s"
          }}
          onMouseOver={e => {
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 6px 20px rgba(187,134,252,0.5)";
          }}
          onMouseOut={e => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.5)";
          }}
        >
          ルーム作成
        </button>

        <hr style={{ border: "0.5px solid #333" }} />

        {/* ルームID入室 */}
        <input
          placeholder="ルームIDを入力"
          value={id}
          onChange={e => setId(e.target.value)}
          style={{
            padding: "10px 15px",
            borderRadius: 8,
            border: "1px solid #444",
            backgroundColor: "#2a2a2a",
            color: "#eee",
            fontSize: 16
          }}
        />
        <button
          onClick={() => nav("/room/" + id)}
          style={{
            padding: "12px 20px",
            borderRadius: 8,
            border: "none",
            backgroundColor: "#03dac6",
            color: "#121212",
            fontWeight: 600,
            cursor: "pointer",
            transition: "transform 0.2s, box-shadow 0.2s"
          }}
          onMouseOver={e => {
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 6px 20px rgba(3,218,198,0.5)";
          }}
          onMouseOut={e => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.5)";
          }}
        >
          入室
        </button>

        {/* 作成済みルーム一覧 */}
        {rooms.length > 0 && (
          <>
            <hr style={{ border: "0.5px solid #333" }} />
            <h3 style={{ color: "#bb86fc" }}>作成済みルーム一覧</h3>
            <ul style={{ listStyle: "none", padding: 0 }}>
              {rooms.map(r => (
                <li key={r.id} style={{
                  marginBottom: 8,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center"
                }}>
                  <span style={{ color: "#eee", wordBreak: "break-all" }}>{r.id}</span>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button
                      onClick={() => nav("/room/" + r.id)}
                      style={{
                        padding: "6px 12px",
                        borderRadius: 6,
                        border: "none",
                        backgroundColor: "#03dac6",
                        color: "#121212",
                        fontWeight: 600,
                        cursor: "pointer"
                      }}
                    >
                      入室
                    </button>
                    <button
                      onClick={() => deleteRoom(r.id)}
                      style={{
                        padding: "6px 12px",
                        borderRadius: 6,
                        border: "none",
                        backgroundColor: "#cf6679",
                        color: "#121212",
                        fontWeight: 600,
                        cursor: "pointer"
                      }}
                    >
                      削除
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      <footer style={{ marginTop: 30, color: "#777" }}>
        &copy; 2026 TRPGサイト
      </footer>
    </div>
  );
}
