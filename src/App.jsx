import React, { useEffect } from "react";
import { gameLogic } from "../utils/gameLogic";
import { getHMAC, generateKey } from "../utils/getHMAC";

const moves = ["rock", "paper", "scissors"];

export default function App() {
  async function startGame() {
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

  const [roundState, setRoundState] = React.useState({});
  // const [systemMove, setSystemMove] = React.useState(
  //   Math.floor(Math.random() * moves.length),
  // );
  // const [key, setKey] = React.useState(generateKey);
  const [result, setResult] = React.useState({});

  useEffect(() => {
    async function test() {
      startGame();
      // const HMAC = await getHMAC(moves[systemMove], key);
    }
    test();
  }, []);

  return (
    <main className="text-stanley-charcoal">
      <h1 className="text-3xl font-bold text-stanley-gold">
        Welcome to the game
      </h1>
      <h2>Please choose your move</h2>
      {moves.map((move, index) => {
        return (
          <button
            key={index}
            onClick={() => {
              setResult({
                ...roundState,
                result: gameLogic(roundState.systemMove, index, moves),
              });
              setRoundState({});
            }}
            disabled={result.result}
          >
            {move}
          </button>
        );
      })}
      {result.result ? (
        <div>
          <h3>{result.result}</h3>
          <button
            onClick={() => {
              startGame();
              setResult({});
            }}
          >
            Play again
          </button>
          <h4>{`Computer Move: ${result.systemMoveText}`}</h4>
          <h5>Having trust issues?</h5>
          <p>
            To check the result, you can, for example, use a web HMAC-generator,
            such as{" "}
            <a href="https://www.freeformatter.com/hmac-generator.html">
              freeformatter.com
            </a>
            . Select text as UTF-8, digest algroritm as SHA-256 and output HEX
            (lowercase).
          </p>

          <p>{`Computer Move HMAC: ${result.HMAC}`}</p>
          <p>{`Computer Move key: ${result.key}`}</p>
        </div>
      ) : (
        <p>Computer Move HMAC: {roundState.HMAC}</p>
      )}
    </main>
  );
}
