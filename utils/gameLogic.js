export function gameLogic(computerMove, playerMove, moves) {
  console.log(`Player: ${moves[playerMove]}, System: ${moves[computerMove]}`);

  const middle = (moves.length - 1) / 2;
  const d = (playerMove - computerMove + moves.length) % moves.length;

  if (d === 0) {
    return "draw";
  } else if (d <= middle) {
    return "win";
  } else {
    return "lose";
  }
}
