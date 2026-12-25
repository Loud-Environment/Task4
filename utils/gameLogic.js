export function gameLogic(computerMove, playerMove, length) {
  const half = (length - 1) / 2;
  const step = (playerMove - computerMove + length) % length;

  if (step === 0) {
    return "draw";
  } else if (step <= half) {
    return "win";
  } else {
    return "lose";
  }
}
