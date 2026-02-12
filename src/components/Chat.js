// src/components/Chat.js
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import { useCollection } from "../hooks/useCollection";
import { useState, useRef, useEffect } from "react";

export default function Chat({ roomId }) {
  const msgs = useCollection(`rooms/${roomId}/messages`);
  const [text, setText] = useState("");
  const scrollRef = useRef();

  const send = async () => {
    if (!text.trim()) return;

    await addDoc(collection(db, "rooms", roomId, "messages"), {
      text,
      createdAt: serverTimestamp(),
      name: "PL1",
      avatar: "https://i.pravatar.cc/32?img=1"
    });

    setText("");
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [msgs]);

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* タイトル固定 */}
      <div style={{
        padding: "10px 12px",
        fontWeight: 600,
        fontSize: 16,
        color: "#bb86fc",
        backgroundColor: "#0d0d0d",
        borderBottom: "1px solid #333"
      }}>
        ルームチャット
      </div>

      {/* メッセージ部分 */}
      <div
        ref={scrollRef}
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "10px",
          display: "flex",
          flexDirection: "column",
          gap: 20
        }}
      >
        {msgs.map((m) => {
          // FirestoreのTimestampをDateに変換
          const time = m.createdAt?.toDate
            ? m.createdAt.toDate()
            : new Date();
          const timeStr = time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

          return (
            <div key={m.id} style={{ display: "flex", gap: 24 }}>
              {/* アイコン */}
              <img
                src={m.avatar || "https://i.pravatar.cc/32?img=2"}
                alt={m.name || "PL"}
                style={{ width: 32, height: 32, borderRadius: "50%", marginTop: 6 }}
              />

              {/* 名前・日時・メッセージ */}
              <div style={{ display: "flex", flexDirection: "column" }}>
                {/* 1行目：名前 + 時間 */}
                <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                  <span style={{ color: "#888", fontWeight: 600, fontSize: 14 }}>
                    {m.name || "PL"}
                  </span>
                  <span style={{ color: "#aaa", fontSize: 12 }}>
                    {timeStr}
                  </span>
                </div>

                {/* 2行目：メッセージ */}
                <div style={{ color: "#eee", fontSize: 14, wordBreak: "break-word" }}>
                  {m.text}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 送信欄 */}
      <div style={{ 
        display: "flex", 
        padding: 10, 
        borderTop: "1px solid #333", 
        gap: 8 
      }}>
        <input 
          value={text} 
          onChange={e => setText(e.target.value)} 
          style={{
            flex: 1,
            padding: "6px 10px",
            borderRadius: 8,
            border: "1px solid #444",
            backgroundColor: "#1f1f1f",
            color: "#eee"
          }}
          placeholder="メッセージを入力"
          onKeyDown={(e) => e.key === "Enter" && send()}
        />
        <button 
          onClick={send} 
          style={{
            padding: "6px 12px",
            borderRadius: 8,
            border: "none",
            backgroundColor: "#03dac6",
            color: "#121212",
            fontWeight: 600,
            cursor: "pointer",
            whiteSpace: "nowrap"
          }}
        >
          送信
        </button>
      </div>
    </div>
  );
}
