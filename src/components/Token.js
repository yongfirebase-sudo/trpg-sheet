import { doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useDrag } from "../hooks/useDrag";

export default function Token({ token, roomId }) {
  const drag = useDrag(token.x, token.y);

  const stop = async () => {
    await updateDoc(
      doc(db, "rooms", roomId, "tokens", token.id),
      { x: drag.x, y: drag.y }
    );
  };

  return (
    <div
      onMouseDown={drag.start}
      onMouseUp={stop}
      style={{
        position: "absolute",
        left: drag.x,
        top: drag.y,
        width: 40,
        height: 40,
        borderRadius: "50%",
        background: "red",
        cursor: "grab"
      }}
    />
  );
}
