import React from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../app/store";
import { shapes } from "../features/game/shapes";

const COLORS = [
  "#1a1a2e", "#FF6B6B", "#FFD93D", "#6BCB77",
  "#4D96FF", "#FF922B", "#CC5DE8", "#20C997",
];

const ScoreBoard: React.FC = () => {
  const { score, nextShape } = useSelector((state: RootState) => state.game);

  const previewGrid: number[][] = Array.from({ length: 4 }, () => Array(4).fill(0));
  const rotations = shapes[nextShape];
  if (rotations) {
    const block = rotations[0];
    for (const [row, col] of block) {
      if (row >= 0 && row < 4 && col >= 0 && col < 4) {
        previewGrid[row][col] = nextShape;
      }
    }
  }

  return (
    <div style={{
      display: "flex", flexDirection: "column", gap: "16px",
      width: "120px", fontFamily: "'Courier New', monospace",
    }}>
      <div style={{
        background: "#0d0d1a", border: "2px solid #2a2a4a",
        borderRadius: "6px", padding: "14px", textAlign: "center",
      }}>
        <div style={{ fontSize: "0.65rem", color: "#555", letterSpacing: "0.15em", marginBottom: "6px" }}>SCORE</div>
        <div style={{ fontSize: "1.6rem", fontWeight: "bold", color: "#FFD93D" }}>{score}</div>
      </div>

      <div style={{
        background: "#0d0d1a", border: "2px solid #2a2a4a",
        borderRadius: "6px", padding: "14px", textAlign: "center",
      }}>
        <div style={{ fontSize: "0.65rem", color: "#555", letterSpacing: "0.15em", marginBottom: "10px" }}>NEXT</div>
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(4, 18px)",
          gap: "2px", justifyContent: "center",
        }}>
          {previewGrid.flat().map((cell, i) => (
            <div key={i} style={{
              width: "18px", height: "18px", borderRadius: "3px",
              background: cell ? COLORS[cell] : "transparent",
            }} />
          ))}
        </div>
      </div>

      <div style={{
        background: "#0d0d1a", border: "2px solid #2a2a4a",
        borderRadius: "6px", padding: "14px",
        fontSize: "0.65rem", color: "#444", lineHeight: "2",
      }}>
        <div>← →  Move</div>
        <div>↓     Drop</div>
        <div>↑     Rotate</div>
        <div>R     Restart</div>
      </div>
    </div>
  );
};

export default ScoreBoard;