// src/hooks/useCollection.js
import { useEffect, useState } from "react";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "../firebase";

export const useCollection = (path) => {
  const [docs, setDocs] = useState([]);

  useEffect(() => {
    if (!path) return;

    const pathArray = path.split("/"); // "rooms/ROOM_ID/messages" → ["rooms", "ROOM_ID", "messages"]
    const q = query(
      collection(db, ...pathArray),
      orderBy("createdAt") // ← 作成日時順に並べる
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const results = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setDocs(results);
    });

    return () => unsubscribe();
  }, [path]);

  return docs;
};
