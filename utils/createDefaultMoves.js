export function createDefaultMoves() {
  return [
    { id: crypto.randomUUID(), name: "Rock" },
    { id: crypto.randomUUID(), name: "Paper" },
    { id: crypto.randomUUID(), name: "Scissors" },
  ];
}
