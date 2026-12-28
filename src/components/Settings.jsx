import React from "react";
import { MdOutlineClose } from "react-icons/md";
import { FaPlus } from "react-icons/fa6";
import { generateName } from "../../utils/generateName.js";
import { validateName } from "../../utils/validateName.js";
import { validateMoves } from "../../utils/validateMoves.js";

export default function Settings({ setIsSettingsOpen, moves, setMoves }) {
  function handleNameChange(name, ID) {
    setMoves((prevMoves) =>
      prevMoves.map((move) => {
        return move.id === ID ? { ...move, name: name } : move;
      }),
    );
  }

  const [error, setError] = React.useState("");

  return (
    <div className="text-stanley-charcoal bg-stanley-light font-roboto w-full">
      <div className="p-5 text-stanley-charcoal bg-stanley-light font-roboto flex w-full justify-between">
        <h1 className="font-antonio uppercase tracking-wide text-xl font-bold">
          Settings
        </h1>
        <button
          className="group font-semibold uppercase  border-3 border-stanley-light rounded-sm disabled:opacity-50 enabled:cursor-pointer"
          onClick={() => {
            const checkedMoves = validateMoves(moves);
            console.log(checkedMoves);
            if (checkedMoves) {
              setError(checkedMoves);
            } else {
              setMoves((prevMoves) =>
                prevMoves.map((move) => {
                  return { ...move, name: move.name.trim() };
                }),
              );
              setIsSettingsOpen((prev) => !prev);
            }
          }}
        >
          <span className="flex gap-2 justify-center items-center group-enabled:group-hover:scale-105 group-enabled:group-active:scale-95">
            Close <MdOutlineClose />
          </span>
        </button>
      </div>
      <div className="p-5 max-w-200 mx-auto">
        <div className="mbe-10">
          <p className="text-xl font-semibold mbe-2">
            Here you can reorder or rename your moves.
          </p>
          {error ? (
            <p className="text-red-400 font-extrabold">{error}</p>
          ) : null}
        </div>
        <div className="w-full h-full inline-grid justify-center gap-4 text-center">
          {moves.map((move) => {
            const error = validateName(move.name, moves, move.id);
            return (
              <div
                className="relative flex flex-col justify-center items-center gap-3 bg-stanley-silver w-50 min-h-25 rounded-sm"
                key={move.id}
              >
                <button
                  onClick={() =>
                    setMoves(
                      moves.filter((prevMove) => prevMove.id !== move.id),
                    )
                  }
                  className="p-2 text-stanley-slate absolute top-0 right-0 text-xl disabled:opacity-25 enabled:hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:text-red-600 rounded-sm"
                  disabled={moves.length < 4}
                >
                  <MdOutlineClose />
                </button>
                <input
                  type="text"
                  value={move.name}
                  onChange={(e) => handleNameChange(e.target.value, move.id)}
                  maxLength={15}
                  className="w-full text-center bg-transparent outline-none text-xl uppercase font-bold"
                />
                {error ? (
                  <p className="normal-case text-red-400 text-sm font-extrabold">
                    {error}
                  </p>
                ) : null}
              </div>
            );
          })}
          <button
            disabled={!generateName(moves)}
            onClick={() => {
              setMoves((prev) => [
                ...prev,
                { id: crypto.randomUUID(), name: generateName(moves) },
              ]);
            }}
            className="flex flex-col justify-center items-center gap-3 bg-stanley-silver w-50 h-25 text-xl uppercase font-bold rounded-sm enabled:hover:border-3 enabled:hover:border-stanley-gold enabled:active:border-3 enabled:active:border-stanley-gold disabled:opacity-50 enabled:cursor-pointer"
          >
            <FaPlus className="text-2xl" />
          </button>
        </div>
      </div>
    </div>
  );
}
