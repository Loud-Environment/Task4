import { names } from "../src/data/names.js";

export function getAvailableNames(currentMoves) {
  const cleanCurrentNames = currentMoves.map((move) =>
    move.name.toLowerCase().trim(),
  );
  return names.filter(
    (name) => !cleanCurrentNames.includes(name.toLowerCase().trim()),
  );
}

export function generateName(currentMoves) {
  const availableNames = getAvailableNames(currentMoves);
  if (availableNames.length === 0) return null;

  const index = Math.floor(Math.random() * availableNames.length);
  return availableNames[index];
}
