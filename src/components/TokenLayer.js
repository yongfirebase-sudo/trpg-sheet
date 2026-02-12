import { useCollection } from "../hooks/useCollection";
import Token from "./Token";

export default function TokenLayer({ roomId }) {
  const tokens = useCollection("rooms/" + roomId + "/tokens");

  return (
    <>
      {tokens.map(t => (
        <Token key={t.id} token={t} roomId={roomId} />
      ))}
    </>
  );
}
