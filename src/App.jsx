import React from "react";
import { createDefaultMoves } from "../utils/createDefaultMoves.js";
import Nav from "../src/components/Nav.jsx";
import Game from "../src/components/Game.jsx";
import Settings from "../src/components/Settings.jsx";

export default function App() {
  const [moves, setMoves] = React.useState(createDefaultMoves);
  const [isSettingsOpen, setIsSettingsOpen] = React.useState(false);

  return isSettingsOpen ? (
    <Settings
      setIsSettingsOpen={setIsSettingsOpen}
      moves={moves}
      setMoves={setMoves}
    />
  ) : (
    <>
      <Nav setIsSettingsOpen={setIsSettingsOpen} />
      <Game moves={moves} />
    </>
  );
}
