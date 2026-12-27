import React from "react";
import { MdOutlineClose } from "react-icons/md";
import { validateMoves } from "../../utils/validateMoves.js";
import { generateName } from "../../utils/generateRandomName.js";

export default function Settings({ setIsSettingsOpen, moves, setMoves }) {
  function handleNameChange(name, ID) {
    setMoves((prevMoves) =>
      prevMoves.map((move) => {
        return move.id === ID ? { ...move, name: name } : move;
      }),
    );
  }

  return (
    <div className="text-stanley-charcoal bg-stanley-light font-roboto w-full">
      <div className="p-5 text-stanley-charcoal bg-stanley-light font-roboto flex w-full justify-between">
        <h1 className="font-antonio uppercase tracking-wide text-xl font-bold">
          Settings
        </h1>
        <button
          className="font-semibold uppercase flex gap-2 justify-center items-center border-3 border-stanley-light rounded-sm"
          onClick={() => {
            setIsSettingsOpen((prev) => !prev);
          }}
        >
          Close <MdOutlineClose />
        </button>
      </div>
      <div className="p-5 max-w-200 mx-auto">
        <p className="text-xl font-semibold mbe-10">
          Here you can reorder or rename your moves.
        </p>
        <div className="w-full h-full inline-grid justify-center gap-4">
          {moves.map((move) => {
            return (
              <div
                className="flex flex-col justify-center items-center gap-3 bg-stanley-silver w-50 h-25 text-xl uppercase font-bold rounded-sm enabled:hover:border-3 enabled:hover:border-stanley-gold enabled:active:border-3 enabled:active:border-stanley-gold disabled:opacity-50 enabled:cursor-pointer"
                key={move.id}
              >
                <input
                  type="text"
                  value={move.name}
                  onChange={(e) => handleNameChange(e.target.value, move.id)}
                  maxLength={18}
                  className="w-full text-center bg-transparent outline-none"
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
