import { doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useRoomDoc } from "../hooks/useRoomDoc";
import TokenLayer from "./TokenLayer";
import { useState } from "react";

export default function MapBoard({ roomId }) {
  const room = useRoomDoc(roomId);
  const [url, setUrl] = useState("");

  const setMap = async () => {
    await updateDoc(doc(db, "rooms", roomId), { mapUrl: url });
  };

  return (
    <div style={{ flex: 1, position: "relative", background: "#222" }}>
      {room?.mapUrl && (
        <img
          src={room.mapUrl}
          alt=""
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      )}

      <TokenLayer roomId={roomId} />

      <div style={{ position: "absolute", top: 10, left: 10 }}>
        <input value={url} onChange={e => setUrl(e.target.value)} />
        <button onClick={setMap}>MAP</button>
      </div>
    </div>
  );
}
