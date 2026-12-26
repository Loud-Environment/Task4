import React, { useEffect } from "react";
import {
  FaRegHandRock,
  FaRegHandScissors,
  FaRegHandPaper,
  FaRegQuestionCircle,
} from "react-icons/fa";
import { IoSettings } from "react-icons/io5";
import { gameLogic } from "../utils/gameLogic";
import { createRound } from "../utils/createRound.js";
import { createDefaultMoves } from "../utils/createDefaultMoves.js";
import { validateMoves } from "../utils/validateMoves.js";
import { generateName } from "../utils/generateRandomName.js";

const moveIcons = {
  Rock: FaRegHandRock,
  Paper: FaRegHandPaper,
  Scissors: FaRegHandScissors,
};

const resultView = {
  win: { text: "You won!", classes: "bg-green-300 text-green-900" },
  lose: { text: "You lost!", classes: "bg-red-300 text-red-900" },
  draw: { text: "It's a tie!", classes: "bg-neutral-300 text-neutral-900" },
};

export default function App() {
  const [roundState, setRoundState] = React.useState({});
  const [moves, setMoves] = React.useState(createDefaultMoves);
  const view = resultView[roundState.result];

  useEffect(() => {
    async function start() {
      setRoundState(await createRound(moves));
    }
    start();
  }, [moves]);

  return (
    <>
      <nav className="p-5 text-stanley-charcoal bg-stanley-light font-roboto flex w-full justify-between">
        <h1 className="font-antonio uppercase tracking-wide text-xl font-bold">
          Rock, Paper... and?
        </h1>
        <button
          onClick={() => {
            console.log(generateName(moves));
          }}
          className="font-semibold uppercase flex gap-2 justify-center items-center border-3 border-stanley-light rounded-sm enabled:hover:border-3 enabled:hover:border-stanley-gold enabled:active:border-3 enabled:active:border-stanley-gold disabled:opacity-50 enabled:cursor-pointer"
        >
          Settings <IoSettings className="" />
        </button>
      </nav>
      <main className="p-5 text-stanley-charcoal bg-stanley-light min-h-dvh font-roboto text-center flex flex-col">
        <div className="max-w-200 mx-auto">
          <section className="w-full h-full flex flex-col">
            <div>
              <h2 className="font-antonio uppercase tracking-wide text-5xl font-bold mbe-5">
                Welcome to the game
              </h2>
              <h2 className="text-xl font-semibold mbe-10">
                Choose your move.
              </h2>
            </div>
            <div className="inline-grid justify-center gap-4">
              {moves.map((move, index) => {
                const Icon = moveIcons[move.name] ?? FaRegQuestionCircle;
                return (
                  <button
                    className="flex flex-col justify-center items-center gap-3 bg-stanley-silver w-50 h-25 text-xl uppercase font-bold rounded-sm enabled:hover:border-3 enabled:hover:border-stanley-gold enabled:active:border-3 enabled:active:border-stanley-gold disabled:opacity-50 enabled:cursor-pointer"
                    key={move.id}
                    onClick={() => {
                      setRoundState((prev) => ({
                        ...prev,
                        result: gameLogic(
                          roundState.systemMove,
                          index,
                          moves.length,
                        ),
                      }));
                    }}
                    disabled={!roundState.HMAC || roundState.result}
                  >
                    {<Icon className="text-4xl" />}
                    {move.name}
                  </button>
                );
              })}
            </div>
          </section>
          {roundState.result ? (
            <div className="mbs-5">
              <h3
                className={`mbs-10 px-10 py-3 rounded-md text-2xl uppercase justify-self-center ${view.classes}`}
              >
                {view.text}
              </h3>
              <h4 className="mbs-2 text-lg">{`Computer Move: ${roundState.systemMoveText}`}</h4>
              <button
                className="min-h-15 min-w-60 bg-stanley-gold font-bold uppercase mbs-5 text-xl rounded-md hover:border-3 hover:border-stanley-slate active:border-3 active:border-stanley-slate cursor-pointer"
                onClick={async () => {
                  setRoundState(await createRound(moves));
                }}
              >
                Play again
              </button>

              <div className="mbs-10 border-3 p-5 border-stanley-gold rounded-md text-start">
                <h5 className="text-center text-lg">Having trust issues?</h5>
                <p className="mbs-5">
                  To check if the soulless machine didn't adapt their move
                  depending on your choice, copy the capitalized move shown
                  above the button and paste it along with the key into an
                  online HMAC generator.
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
                  <span className="font-mono">{roundState.HMAC}</span>
                </p>
                <p className="mbs-5 wrap-anywhere">
                  Computer Move key:{` `}
                  <span className="font-mono">{roundState.key}</span>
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
    </>
  );
}
