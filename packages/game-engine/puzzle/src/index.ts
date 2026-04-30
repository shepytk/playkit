export interface PuzzleDifficulty {
  level: number;
  pieceCount: number;
}

export function puzzleDifficultyFromLevel(level: number): PuzzleDifficulty {
  const safeLevel = Math.max(1, Math.min(10, Math.floor(level)));
  return {
    level: safeLevel,
    pieceCount: safeLevel * 4
  };
}
