export const clamp = (value, min, max) => {
  return Math.min(Math.max(value, min), max);
};

export const distance = (pos1, pos2) => {
  return Math.abs(pos1.x - pos2.x) + Math.abs(pos1.y - pos2.y);
};

export const isAdjacent = (pos1, pos2) => {
  const dx = Math.abs(pos1.x - pos2.x);
  const dy = Math.abs(pos1.y - pos2.y);
  return dx <= 1 && dy <= 1 && (dx !== 0 || dy !== 0);
};

export const generateId = () => {
  return Math.random().toString(36).substr(2, 9);
};
