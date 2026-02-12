import { roll } from "../utils/dice";

export default function Dice() {
  return (
    <div>
      <h3>Dice</h3>
      <button onClick={() => alert(roll("1d100"))}>1d100</button>
    </div>
  );
}
