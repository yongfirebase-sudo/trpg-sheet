import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";
import { useEffect, useState } from "react";

export function useRoomDoc(roomId) {
  const [data, setData] = useState(null);

  useEffect(() => {
    return onSnapshot(doc(db, "rooms", roomId), s => {
      setData(s.data());
    });
  }, [roomId]);

  return data;
}
