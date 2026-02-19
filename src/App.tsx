import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { moveLeft, moveRight, moveDown, rotate, restart } from "./features/game/gameSlice";
import type { RootState } from "./app/store";
import GridBoard from "./components/GridBoard";
import ScoreBoard from "./components/ScoreBoard";

const App = () => {
  const dispatch = useDispatch();
  const { isRunning, gameOver } = useSelector((state: RootState) => state.game);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowLeft":  e.preventDefault(); dispatch(moveLeft());  break;
        case "ArrowRight": e.preventDefault(); dispatch(moveRight()); break;
        case "ArrowDown":  e.preventDefault(); dispatch(moveDown());  break;
        case "ArrowUp":    e.preventDefault(); dispatch(rotate());    break;
        case "r":
        case "R":          dispatch(restart()); break;
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [dispatch]);

  useEffect(() => {
    if (!isRunning || gameOver) return;
    const interval = setInterval(() => dispatch(moveDown()), 600);
    return () => clearInterval(interval);
  }, [isRunning, gameOver, dispatch]);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a1a",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Courier New', monospace",
    }}>
      <h1 style={{
        color: "#FFD93D",
        letterSpacing: "0.4em",
        fontSize: "1.4rem",
        marginBottom: "24px",
        textTransform: "uppercase",
        fontWeight: "normal",
      }}>
        Tetris Redux
      </h1>

      <div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
        <GridBoard />
        <ScoreBoard />
      </div>
    </div>
  );
};

export default App;