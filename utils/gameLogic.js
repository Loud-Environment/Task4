export function gameLogic(computerMove, playerMove) {
  const moves = [
    "rock",
    "paper",
    "scissors",
  ]; /* "rock", "spock", "paper", "lizard", "scissors" */
  const randomNumber = Math.floor(Math.random() * moves.length);
  const systemMove = randomNumber;

  console.log(`Player: ${moves[playerMove]}, System: ${moves[systemMove]}`);

  const middle = (moves.length - 1) / 2;
  const d = (playerMove - systemMove + moves.length) % moves.length;

  if (d === 0) {
    return "It's a tie!";
  } else if (d <= middle) {
    return "Player wins!";
  } else {
    return "Computer wins!";
  }
}
