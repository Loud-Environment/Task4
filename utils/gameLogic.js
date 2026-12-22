export function gameLogic(computerMove, playerMove, moves) {
  console.log(`Player: ${moves[playerMove]}, System: ${moves[computerMove]}`);

  const middle = (moves.length - 1) / 2;
  const d = (playerMove - computerMove + moves.length) % moves.length;

  if (d === 0) {
    return "It's a tie!";
  } else if (d <= middle) {
    return "Player wins!";
  } else {
    return "Computer wins!";
  }
}
