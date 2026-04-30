import type { ChildProfile, GameRoundResult } from "@okg/data";

export interface DifficultyRecommendation {
  nextDifficulty: number;
  reason: "increase" | "decrease" | "hold";
}

export interface NextGameRecommendation {
  nextGame: "memory" | "puzzle" | "story";
  confidence: number;
}

export interface MemoryHint {
  type: "pair-zone" | "retry-focus";
  message: string;
}

export function recommendMemoryDifficulty(
  child: ChildProfile,
  recentResults: GameRoundResult[],
  currentDifficulty: number
): DifficultyRecommendation {
  const bounded = clamp(currentDifficulty, 1, 10);
  if (recentResults.length === 0) {
    return {
      nextDifficulty: clamp(child.preferredDifficulty ?? bounded, 1, 10),
      reason: "hold"
    };
  }

  const avgAccuracy = average(recentResults.map((r) => r.metrics.accuracy));
  const avgMistakes = average(recentResults.map((r) => r.metrics.mistakes));

  if (avgAccuracy >= 0.85 && avgMistakes <= 1) {
    return { nextDifficulty: clamp(bounded + 1, 1, 10), reason: "increase" };
  }

  if (avgAccuracy < 0.55 || avgMistakes >= 4) {
    return { nextDifficulty: clamp(bounded - 1, 1, 10), reason: "decrease" };
  }

  return { nextDifficulty: bounded, reason: "hold" };
}

export function recommendNextGame(recentResults: GameRoundResult[]): NextGameRecommendation {
  if (recentResults.length === 0) {
    return { nextGame: "memory", confidence: 0.6 };
  }

  const latest = recentResults.at(-1);
  if (!latest) {
    return { nextGame: "memory", confidence: 0.5 };
  }

  if (latest.metrics.accuracy >= 0.8) {
    return { nextGame: "puzzle", confidence: 0.72 };
  }

  return { nextGame: "memory", confidence: 0.8 };
}

export function generateMemoryHint(result: GameRoundResult): MemoryHint {
  if (result.metrics.mistakes >= 3) {
    return {
      type: "retry-focus",
      message: "Try to remember just two card spots before flipping again."
    };
  }

  return {
    type: "pair-zone",
    message: "Look for card pairs in one corner first, then move across the board."
  };
}

function average(values: number[]): number {
  if (values.length === 0) {
    return 0;
  }
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
