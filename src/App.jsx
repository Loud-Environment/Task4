import React from "react";
import { gameLogic } from "../utils/gameLogic";

const moves = [
  "rock",
  "paper",
  "scissors",
]; /* "rock", "spock", "paper", "lizard", "scissors" */

const options = moves.map((move, index) => ({
  value: index,
  label: move[0].toUpperCase() + move.slice(1),
}));

export default function App() {
  const [systemMove, setSystemMove] = React.useState(
    Math.floor(Math.random() * moves.length),
  );
  const [result, setResult] = React.useState("");

  return (
    <main>
      <h1>Welcome to the game</h1>
      <h2>Please choose your move</h2>
      {options.map((option) => {
        return (
          <button
            key={option.value}
            onClick={() => {
              setResult(gameLogic(systemMove, option.value, moves));
              setSystemMove(Math.floor(Math.random() * moves.length));
            }}
            disabled={result}
          >
            {option.label}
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
