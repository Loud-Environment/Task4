import React, { useEffect } from "react";
import { gameLogic } from "../utils/gameLogic";
import { getHMAC } from "../utils/getHMAC";

const moves = ["rock", "paper", "scissors"];
const arr = new Uint32Array(32);

export default function App() {
  const [systemMove, setSystemMove] = React.useState(
    Math.floor(Math.random() * moves.length),
  );
  const [result, setResult] = React.useState("");

  useEffect(() => {
    async function test() {
      const HMAC = await getHMAC(
        "The quick brown fox jumps over the lazy dog",
        "rock",
      );
      console.log(HMAC);
    }
    test();
  }, []);

  return (
    <main>
      <h1>Welcome to the game</h1>
      <h2>Please choose your move</h2>
      {moves.map((move, index) => {
        return (
          <button
            key={index}
            onClick={() => {
              setResult(gameLogic(systemMove, index, moves));
              setSystemMove(Math.floor(Math.random() * moves.length));
            }}
            disabled={result}
          >
            {move}
          </button>
        );
      })}
      {result ? (
        <div>
          <p>{result}</p>
          <button
            onClick={() => {
              setResult("");
            }}
          >
            Play again
          </button>
        </div>
      ) : null}
    </main>
  );
}
