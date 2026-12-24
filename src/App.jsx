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
    <main className="p-5 text-stanley-charcoal w-full h-full bg-stanley-light w-screen min-h-dvh font-roboto text-center flex flex-col">
      <section className="w-full h-full flex flex-col flex-1">
        <div>
          <h1 className="font-antonio uppercase tracking-wide text-4xl font-bold mbe-5">
            Welcome to the game
          </h1>
          <h2 className="text-2xl font-black mbe-10">
            Please choose your move
          </h2>
        </div>
        <div className="inline-grid justify-center gap-4">
          {moves.map((move, index) => {
            return (
              <button
                className="bg-stanley-silver w-50 h-25 text-xl uppercase font-bold rounded-sm hover:border-3 hover:border-stanley-gold active:border-3 active:border-stanley-gold"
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
        </div>
      </section>
      {result.result ? (
        <div className="mbs-5">
          <h3 className="text-2xl uppercase">{`Your result: ${result.result}`}</h3>
          <h4 className="mbs-2">{`Computer Move: ${result.systemMoveText}`}</h4>
          <button
            className="min-h-15 min-w-60 bg-stanley-gold font-bold uppercase mbs-3"
            onClick={() => {
              startGame();
              setResult({});
            }}
          >
            Play again
          </button>

          <div className="mbs-10 border-3 border-stanley-gold rounded-md">
            <h5>Having trust issues?</h5>
            <p>
              To check the result, you can, for example, use a web
              HMAC-generator, such as{" "}
              <a href="https://www.freeformatter.com/hmac-generator.html">
                freeformatter.com
              </a>
              . Select text as UTF-8, digest algroritm as SHA-256 and output HEX
              (lowercase).
            </p>

            <p className="wrap-anywhere">{`Computer Move HMAC: ${result.HMAC}`}</p>
            <p className="p-3 wrap-anywhere">{`Computer Move key: ${result.key}`}</p>
          </div>
        </div>
      ) : (
        <p className="p-3 wrap-anywhere mbs-10">
          Computer Move HMAC: {roundState.HMAC}
        </p>
      )}
    </main>
  );
}
