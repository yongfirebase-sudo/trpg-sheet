export function roll(str) {
  const [c, s] = str.split("d").map(Number);
  let t = 0;
  for (let i = 0; i < c; i++)
    t += Math.floor(Math.random() * s) + 1;
  return t;
}
