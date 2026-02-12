// src/pages/Room.js
import { useState } from "react";
import { useParams } from "react-router-dom";
import MapBoard from "../components/MapBoard";
import Chat from "../components/Chat";
import Dice from "../components/Dice";

export default function Room() {
  const { roomId } = useParams();
  const [rightWidth, setRightWidth] = useState(400);

  // ドラッグで右側幅を変更
  const startResize = (e) => {
    e.preventDefault();
    const startX = e.clientX;
    const startWidth = rightWidth;

    const onMouseMove = (e) => {
      const newWidth = startWidth - (e.clientX - startX);
      setRightWidth(Math.min(600, Math.max(200, newWidth)));
    };

    const onMouseUp = () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* 左側：マップ */}
      <div style={{ flex: 1, minWidth: 200, backgroundColor: "#2b2b2b", padding: 0 }}>
      </div>

      {/* 境界線 */}
      <div 
        style={{ width: 5, cursor: "col-resize", backgroundColor: "#555" }}
        onMouseDown={startResize}
      />

      {/* 右側：チャット＋ダイス */}
      <div style={{
        width: rightWidth,
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#121212",
        overflow: "hidden",
      }}>
        <div style={{ flex: 1, minHeight: 0 }}>
          <Chat roomId={roomId} />
        </div>
        <div style={{ padding: 10 }}>
          <Dice roomId={roomId} />
        </div>
      </div>
    </div>
  );
}
