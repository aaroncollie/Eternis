export const random = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

export const randomChoice = (array) => {
  return array[Math.floor(Math.random() * array.length)];
};

export const shuffle = (array) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

export const randomFloat = (min, max) => {
  return Math.random() * (max - min) + min;
};
