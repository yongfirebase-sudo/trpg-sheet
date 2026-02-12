import { useState } from "react";

export function useDrag(x0, y0) {
  const [pos, setPos] = useState({ x: x0, y: y0 });

  const start = e => {
    const sx = e.clientX - pos.x;
    const sy = e.clientY - pos.y;

    const move = ev => {
      setPos({ x: ev.clientX - sx, y: ev.clientY - sy });
    };

    const up = () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseup", up);
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseup", up);
  };

  return { ...pos, start };
}
