export function whichMovesBeatsThis(interestedMove, length) {
  const beaten = [];
  const half = (length - 1) / 2;

  for (let k = 1; k <= half; k++) {
    const j = (interestedMove - k + length) % length;
    beaten.push(j);
  }

  return beaten;
}
