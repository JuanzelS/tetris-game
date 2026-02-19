import { createSlice } from "@reduxjs/toolkit";
import { randomShape } from "./shapes";
import { createEmptyGrid, canMoveTo, addBlockToGrid, checkRows } from "./utils";

interface GameState {
  grid: number[][];
  shape: number;
  nextShape: number;
  x: number;
  y: number;
  rotation: number;
  score: number;
  isRunning: boolean;
  gameOver: boolean;
}

const defaultState = (): GameState => ({
  grid: createEmptyGrid(),
  shape: randomShape(),
  nextShape: randomShape(),
  x: 3,
  y: -2,
  rotation: 0,
  score: 0,
  isRunning: true,
  gameOver: false,
});

const gameSlice = createSlice({
  name: "game",
  initialState: defaultState(),
  reducers: {
    moveLeft: (state) => {
      if (canMoveTo(state.shape, state.grid, state.x - 1, state.y, state.rotation))
        state.x--;
    },
    moveRight: (state) => {
      if (canMoveTo(state.shape, state.grid, state.x + 1, state.y, state.rotation))
        state.x++;
    },
    moveDown: (state) => {
      if (state.gameOver) return;
      if (canMoveTo(state.shape, state.grid, state.x, state.y + 1, state.rotation)) {
        state.y++;
      } else {
        const { newGrid, gameOver } = addBlockToGrid(
          state.shape, state.grid, state.x, state.y, state.rotation
        );
        if (gameOver) { state.gameOver = true; return; }
        state.grid = newGrid;
        state.score += checkRows(newGrid);
        state.shape = state.nextShape;
        state.nextShape = randomShape();
        state.x = 3;
        state.y = -2;
        state.rotation = 0;
      }
    },
    rotate: (state) => {
      const next = state.rotation + 1;
      if (canMoveTo(state.shape, state.grid, state.x, state.y, next))
        state.rotation = next;
    },
    restart: () => defaultState(),
  },
});

export const { moveLeft, moveRight, moveDown, rotate, restart } = gameSlice.actions;
export default gameSlice.reducer;