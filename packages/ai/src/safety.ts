export interface StoryPrompt {
  setting: "garden" | "space" | "ocean";
  goal: string;
  maxSentences: number;
}

export interface SafeStory {
  title: string;
  sentences: string[];
}

export function createSafeStory(prompt: StoryPrompt): SafeStory {
  const safeGoal = sanitizeGoal(prompt.goal);
  const sentenceLimit = clamp(prompt.maxSentences, 2, 6);

  const title = `${capitalize(prompt.setting)} Adventure`;
  const sentences = [
    `A friendly guide explores the ${prompt.setting} with a child learner.`,
    `They practice ${safeGoal} with calm steps and cheerful encouragement.`,
    `Together they finish with a high-five and a plan for the next game.`
  ].slice(0, sentenceLimit);

  return { title, sentences };
}

function sanitizeGoal(goal: string): string {
  const trimmed = goal.trim().toLowerCase();
  const blockedTerms = ["violence", "weapon", "hate", "adult"];
  if (!trimmed || blockedTerms.some((term) => trimmed.includes(term))) {
    return "memory and focus";
  }
  return trimmed;
}

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
