import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db, auth } from "../firebase";
import { useCollection } from "../hooks/useCollection";
import { useState, useRef, useEffect } from "react";

export default function Chat({ roomId }) {
  const msgs = useCollection(`rooms/${roomId}/messages`);
  const [text, setText] = useState("");
  const scrollRef = useRef();

  // 匿名ユーザー管理（名前とアイコンを固定）
  const [anonUser, setAnonUser] = useState(() => {
    const saved = localStorage.getItem("anonUser");
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (!anonUser && !auth.currentUser) {
      const id = Math.floor(Math.random() * 1000);
      const name = `匿名${id}`;
      const avatar = `https://i.pravatar.cc/36?u=${id}`; // uパラメータで固定化
      const user = { name, avatar };
      localStorage.setItem("anonUser", JSON.stringify(user));
      setAnonUser(user);
    }
  }, [anonUser]);

  const send = async () => {
    if (!text.trim()) return;

    const user = auth.currentUser;
    const payload = {
      text,
      createdAt: serverTimestamp(),
      name: user ? user.displayName : anonUser.name,
      avatar: user ? user.photoURL : anonUser.avatar
    };

    await addDoc(collection(db, "rooms", roomId, "messages"), payload);
    setText("");
  };

  // メッセージ自動スクロール
  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [msgs]);

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* タイトル */}
      <div style={{ padding: "10px 12px", fontWeight: 600, fontSize: 16, color: "#bb86fc", backgroundColor: "#0d0d0d", borderBottom: "1px solid #333" }}>
        ルームチャット
      </div>

      {/* メッセージ表示 */}
      <div ref={scrollRef} style={{ flex: 1, overflowY: "auto", padding: 10, display: "flex", flexDirection: "column", gap: 20 }}>
        {msgs.map((m) => {
          const time = m.createdAt?.toDate ? m.createdAt.toDate() : new Date();
          const timeStr = time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
          return (
            <div key={m.id} style={{ display: "flex", gap: 24 }}>
              {/* アイコン */}
              <img src={m.avatar || "https://i.pravatar.cc/36?img=2"} alt={m.name} style={{ width: 36, height: 36, borderRadius: "50%", marginTop: 6 }} />

              {/* 名前・日時・メッセージ */}
              <div style={{ display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                  <span style={{ color: "#888", fontWeight: 600, fontSize: 14 }}>{m.name}</span>
                  <span style={{ color: "#aaa", fontSize: 12 }}>{timeStr}</span>
                </div>
                <div style={{ color: "#eee", fontSize: 14, wordBreak: "break-word" }}>{m.text}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 入力欄 */}
      <div style={{ display: "flex", padding: 10, borderTop: "1px solid #333", gap: 8 }}>
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="メッセージを入力"
          onKeyDown={e => e.key === "Enter" && send()}
          style={{ flex: 1, padding: "6px 10px", borderRadius: 8, border: "1px solid #444", backgroundColor: "#1f1f1f", color: "#eee" }}
        />
        <button onClick={send} style={{ padding: "6px 12px", borderRadius: 8, border: "none", backgroundColor: "#03dac6", color: "#121212", fontWeight: 600, cursor: "pointer" }}>
          送信
        </button>
      </div>
    </div>
  );
}
