export interface ChildProfile {
  id: string;
  displayName: string;
  age: number;
  preferredDifficulty?: number;
  createdAtIso: string;
}

export interface GameSession {
  id: string;
  childProfileId: string;
  gameEngine: "memory" | "puzzle" | "story";
  startedAtIso: string;
  finishedAtIso?: string;
}

export interface PerformanceMetrics {
  accuracy: number;
  speed: number;
  mistakes: number;
  hintsUsed: number;
}

export interface GameRoundResult {
  id: string;
  sessionId: string;
  roundIndex: number;
  difficulty: number;
  durationMs: number;
  moves: number;
  matchesFound: number;
  metrics: PerformanceMetrics;
  completedAtIso: string;
}

export interface SkillProgress {
  childProfileId: string;
  skillId: string;
  level: number;
  confidence: number;
  updatedAtIso: string;
}
