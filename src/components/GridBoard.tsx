import React from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../app/store";
import { shapes } from "../features/game/shapes";

const COLORS = [
  "#1a1a2e", "#FF6B6B", "#FFD93D", "#6BCB77",
  "#4D96FF", "#FF922B", "#CC5DE8", "#20C997",
];

const GridBoard: React.FC = () => {
  const { grid, shape, x, y, rotation, gameOver } = useSelector(
    (state: RootState) => state.game
  );

  const displayGrid = grid.map((row) => [...row]);
  const rotations = shapes[shape];
  if (rotations) {
    const block = rotations[rotation % rotations.length];
    for (const [row, col] of block) {
      const ny = y + row;
      const nx = x + col;
      if (ny >= 0 && ny < 20 && nx >= 0 && nx < 10) {
        displayGrid[ny][nx] = shape;
      }
    }
  }

  return (
    <div style={{ position: "relative" }}>
      {gameOver && (
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          background: "rgba(0,0,0,0.8)",
          display: "flex", alignItems: "center", justifyContent: "center",
          zIndex: 10, borderRadius: "6px",
        }}>
          <span style={{ color: "#FF6B6B", fontSize: "1.8rem", fontWeight: "bold", letterSpacing: "0.1em" }}>
            GAME OVER
          </span>
        </div>
      )}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(10, 30px)",
        gap: "2px",
        background: "#0d0d1a",
        padding: "6px",
        borderRadius: "6px",
        border: "2px solid #2a2a4a",
      }}>
        {displayGrid.flat().map((cell, i) => (
          <div key={i} style={{
            width: "30px",
            height: "30px",
            borderRadius: "4px",
            background: COLORS[cell] ?? COLORS[0],
            boxShadow: cell ? "inset 0 0 8px rgba(255,255,255,0.2)" : "none",
          }} />
        ))}
      </div>
    </div>
  );
};

export default GridBoard;