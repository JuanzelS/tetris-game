import { shapes } from "./shapes";

export const createEmptyGrid = () =>
  Array.from({ length: 20 }, () => Array(10).fill(0));

export const canMoveTo = (
  shape: number,
  grid: number[][],
  x: number,
  y: number,
  rotation: number
): boolean => {
  const rotations = shapes[shape];
  if (!rotations) return false;
  const block = rotations[rotation % rotations.length];
  for (const [row, col] of block) {
    const newX = x + col;
    const newY = y + row;
    if (newX < 0 || newX >= 10 || newY >= 20) return false;
    if (newY >= 0 && grid[newY][newX]) return false;
  }
  return true;
};

export const addBlockToGrid = (
  shape: number,
  grid: number[][],
  x: number,
  y: number,
  rotation: number
) => {
  let gameOver = false;
  const rotations = shapes[shape];
  const block = rotations[rotation % rotations.length];
  const newGrid = grid.map((row) => [...row]);
  for (const [row, col] of block) {
    const yIndex = y + row;
    const xIndex = x + col;
    if (yIndex < 0) {
      gameOver = true;
    } else {
      newGrid[yIndex][xIndex] = shape;
    }
  }
  return { newGrid, gameOver };
};

export const checkRows = (grid: number[][]): number => {
  let rowsCleared = 0;
  for (let row = grid.length - 1; row >= 0; row--) {
    if (grid[row].every((cell) => cell !== 0)) {
      grid.splice(row, 1);
      grid.unshift(Array(10).fill(0));
      rowsCleared++;
      row++;
    }
  }
  return rowsCleared * 100;
};