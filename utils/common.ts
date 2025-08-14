export const capitalize = (word: string) => {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

export const withAlpha = (hex: string, alpha: number) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

export const pickRandomIdx = (len: number, avoid?: number | null) => {
  if (len <= 1 || avoid == null) return Math.floor(Math.random() * len);
  let idx = Math.floor(Math.random() * len);
  if (idx === avoid) idx = (idx + 1) % len; // simple no-immediate-repeat
  return idx;
};