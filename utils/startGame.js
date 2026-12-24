import { getHMAC, generateKey } from "./getHMAC";

export async function startGame(setRoundState, moves) {
  const systemMove = Math.floor(Math.random() * moves.length);
  const key = generateKey();
  const systemMoveText =
    moves[systemMove][0].toUpperCase() + moves[systemMove].slice(1);

  setRoundState({
    systemMove: systemMove,
    systemMoveText: systemMoveText,
    key: key,
    HMAC: await getHMAC(systemMoveText, key),
  });
}
