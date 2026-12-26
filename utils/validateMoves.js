import { validateName } from "./validateName.js";

export function validateMoves(moves) {
  if (moves.length < 3) {
    return "The number of moves should be at least three.";
  }

  if (moves.length % 2 === 0) {
    return "The number of moves should be odd.";
  }

  for (const move of moves) {
    const result = validateName(move.name, moves, move.id);
    if (result !== null) {
      return result;
    }
  }

  return null;
}
