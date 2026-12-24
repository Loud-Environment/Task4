import React, { useEffect } from "react";
import {
  FaRegHandRock,
  FaRegHandScissors,
  FaRegHandPaper,
} from "react-icons/fa";
import { gameLogic } from "../utils/gameLogic";
import { startGame } from "../utils/startGame";

const moves = ["rock", "paper", "scissors"];

export default function App() {
  const [roundState, setRoundState] = React.useState({});
  const [result, setResult] = React.useState({});

  useEffect(() => {
    async function start() {
      startGame(setRoundState, moves);
    }
    start();
  }, []);

  return (
    <main
      className="p-5 text-stanley-charcoal bg-stanley-light min-h-dvh font-roboto text-center flex flex-col
"
    >
      <div className="max-w-200 mx-auto">
        <section className="w-full h-full flex flex-col">
          <div>
            <h1 className="font-antonio uppercase tracking-wide text-5xl font-bold mbe-5">
              Welcome to the game
            </h1>
            <h2 className="text-xl font-semibold mbe-10">Choose your move.</h2>
          </div>
          <div className="inline-grid justify-center gap-4">
            {moves.map((move, index) => {
              return (
                <button
                  className="flex flex-col justify-center items-center gap-3 bg-stanley-silver w-50 h-25 text-xl uppercase font-bold rounded-sm enabled:hover:border-3 enabled:hover:border-stanley-gold enabled:active:border-3 enabled:active:border-stanley-gold disabled:opacity-50 enabled:cursor-pointer"
                  key={index}
                  onClick={() => {
                    setResult({
                      ...roundState,
                      result: gameLogic(roundState.systemMove, index, moves),
                    });
                    setRoundState({});
                  }}
                  disabled={result.result && result.HMAC}
                >
                  {move === "rock" ? (
                    <FaRegHandRock className="text-4xl" />
                  ) : move === "scissors" ? (
                    <FaRegHandScissors className="text-4xl" />
                  ) : move === "paper" ? (
                    <FaRegHandPaper className="text-4xl" />
                  ) : null}
                  {move}
                </button>
              );
            })}
          </div>
        </section>
        {result.result ? (
          <div className="mbs-5">
            <h3
              className={`mbs-10 px-10 py-3 rounded-md text-2xl uppercase justify-self-center ${
                result.result === "draw"
                  ? "bg-neutral-300 text-neutral-900"
                  : result.result === "win"
                    ? "bg-green-300 text-green-900"
                    : "bg-red-300 text-red-900"
              }`}
            >
              {result.result === "draw"
                ? "It's a tie!"
                : result.result === "win"
                  ? "You won!"
                  : "You lost!"}
            </h3>
            <h4 className="mbs-2 text-lg">{`Computer Move: ${result.systemMoveText}`}</h4>
            <button
              className="min-h-15 min-w-60 bg-stanley-gold font-bold uppercase mbs-5 text-xl rounded-md hover:border-3 hover:border-stanley-slate active:border-3 active:border-stanley-slate cursor-pointer"
              onClick={() => {
                startGame(setRoundState, moves);
                setResult({});
              }}
            >
              Play again
            </button>

            <div className="mbs-10 border-3 p-5 border-stanley-gold rounded-md text-start">
              <h5 className="text-center text-lg">Having trust issues?</h5>
              <p className="mbs-5">
                To verify the result, copy the capitalized move shown above the
                button and paste it along with the key into an online HMAC
                generator.
              </p>
              <p className="mbs-5">
                For example, you can use {` `}
                <a
                  className="underline font-bold underline-offset-4"
                  href="https://www.freeformatter.com/hmac-generator.html"
                >
                  freeformatter.com
                </a>
                . Set the input to UTF-8, the digest algorithm to SHA-256, and
                the output format to lowercase HEX.
              </p>
              <p className="mbs-5 wrap-anywhere">
                Computer Move HMAC:{` `}
                <span className="font-mono">{result.HMAC}</span>
              </p>
              <p className="mbs-5 wrap-anywhere">
                Computer Move key:{` `}
                <span className="font-mono">{result.key}</span>
              </p>
            </div>
          </div>
        ) : (
          <p className="wrap-anywhere mbs-10">
            Computer Move HMAC:{" "}
            <span className="font-mono">{roundState.HMAC}</span>
          </p>
        )}
      </div>
    </main>
  );
}
