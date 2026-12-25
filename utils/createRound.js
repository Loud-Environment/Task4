import { getHMAC, generateKey } from "./getHMAC";

export async function createRound(setRoundState, moves) {
  const systemMove = Math.floor(Math.random() * moves.length);
  const key = generateKey();
  const systemMoveText = moves[systemMove].name;

  setRoundState({
    systemMove: systemMove,
    systemMoveText: systemMoveText,
    key: key,
    HMAC: await getHMAC(systemMoveText, key),
  });
}
