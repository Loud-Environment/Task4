export function validateName(newMove, moves, ignoreID) {
  const trimmedMove = newMove.trim();

  if (!trimmedMove) return "Name can't be empty!";
  if (trimmedMove.length > 24) return "Name is too long (max 24)";

  const exists = moves.some(
    (move) =>
      move.id !== ignoreID &&
      move.name.trim().toLowerCase() === trimmedMove.toLowerCase(),
  );

  if (exists) return "The name already exists!";

  return null;
}
