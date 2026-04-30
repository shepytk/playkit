import type { ChildProfile, GameSession } from "@okg/data";

export const PAIRS_PER_ROUND = 6;
export const MISMATCH_REVEAL_MS = 850;

export const learnerProfile: ChildProfile = {
  id: "child-1",
  displayName: "Learner",
  age: 7,
  preferredDifficulty: 2,
  createdAtIso: new Date().toISOString()
};

export const memorySession: GameSession = {
  id: "memory-session-1",
  childProfileId: learnerProfile.id,
  gameEngine: "memory",
  startedAtIso: new Date().toISOString()
};
