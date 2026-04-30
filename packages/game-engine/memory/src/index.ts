import type { GameRoundResult, PerformanceMetrics } from "@okg/data";

const DEFAULT_FACES = [
  "apple",
  "bird",
  "cat",
  "dog",
  "fish",
  "leaf",
  "moon",
  "star",
  "sun",
  "tree",
  "water",
  "wind"
] as const;

export interface MemoryCard {
  id: string;
  pairId: string;
  face: string;
  isFaceUp: boolean;
  isMatched: boolean;
}

export interface MemoryRoundState {
  seed: number;
  cards: MemoryCard[];
  totalPairs: number;
  flips: number;
  moves: number;
  matchesFound: number;
  openedCardIds: string[];
  startedAtMs: number;
  completedAtMs?: number;
}

export interface StartRoundInput {
  pairCount: number;
  seed: number;
  startedAtMs: number;
  faces?: string[];
}

export type FlipEvent =
  | { type: "ignored"; reason: "already-face-up" | "already-matched" | "invalid-card" }
  | { type: "first-flip"; cardId: string }
  | { type: "match"; cardIds: [string, string]; pairId: string }
  | { type: "mismatch"; cardIds: [string, string] }
  | { type: "round-complete"; cardIds: [string, string]; pairId: string };

export interface FlipResult {
  state: MemoryRoundState;
  event: FlipEvent;
}

export interface RoundResultInput {
  state: MemoryRoundState;
  sessionId: string;
  roundIndex: number;
  difficulty: number;
  hintsUsed: number;
}

export function startMemoryRound(input: StartRoundInput): MemoryRoundState {
  if (!Number.isInteger(input.pairCount) || input.pairCount < 2) {
    throw new Error("pairCount must be an integer >= 2");
  }

  const selectedFaces = (input.faces ?? [...DEFAULT_FACES]).slice(0, input.pairCount);
  if (selectedFaces.length < input.pairCount) {
    throw new Error("Not enough faces to generate requested pairs");
  }

  const unshuffledCards = selectedFaces.flatMap((face, index) => {
    const pairId = `pair-${index + 1}`;
    return [
      { id: `${pairId}-a`, pairId, face, isFaceUp: false, isMatched: false },
      { id: `${pairId}-b`, pairId, face, isFaceUp: false, isMatched: false }
    ] satisfies MemoryCard[];
  });

  return {
    seed: input.seed,
    cards: shuffleCards(unshuffledCards, input.seed),
    totalPairs: input.pairCount,
    flips: 0,
    moves: 0,
    matchesFound: 0,
    openedCardIds: [],
    startedAtMs: input.startedAtMs
  };
}

export function flipMemoryCard(state: MemoryRoundState, cardId: string, nowMs: number): FlipResult {
  const target = state.cards.find((card) => card.id === cardId);
  if (!target) {
    return { state, event: { type: "ignored", reason: "invalid-card" } };
  }
  if (target.isMatched) {
    return { state, event: { type: "ignored", reason: "already-matched" } };
  }
  if (target.isFaceUp) {
    return { state, event: { type: "ignored", reason: "already-face-up" } };
  }

  const cards = state.cards.map((card) =>
    card.id === cardId ? { ...card, isFaceUp: true } : card
  );

  const opened = [...state.openedCardIds, cardId];
  const nextFlips = state.flips + 1;

  if (opened.length === 1) {
    return {
      state: { ...state, cards, flips: nextFlips, openedCardIds: opened },
      event: { type: "first-flip", cardId }
    };
  }

  const [firstId, secondId] = opened as [string, string];
  const firstCard = cards.find((card) => card.id === firstId);
  const secondCard = cards.find((card) => card.id === secondId);
  if (!firstCard || !secondCard) {
    return {
      state: { ...state, cards, flips: nextFlips, openedCardIds: [] },
      event: { type: "ignored", reason: "invalid-card" }
    };
  }

  if (firstCard.pairId === secondCard.pairId) {
    const matchedCards = cards.map((card) =>
      card.pairId === firstCard.pairId ? { ...card, isMatched: true } : card
    );
    const matchesFound = state.matchesFound + 1;
    const complete = matchesFound === state.totalPairs;
    return {
      state: {
        ...state,
        cards: matchedCards,
        flips: nextFlips,
        moves: state.moves + 1,
        matchesFound,
        openedCardIds: [],
        completedAtMs: complete ? nowMs : state.completedAtMs
      },
      event: complete
        ? { type: "round-complete", cardIds: [firstId, secondId], pairId: firstCard.pairId }
        : { type: "match", cardIds: [firstId, secondId], pairId: firstCard.pairId }
    };
  }

  const resetCards = cards.map((card) =>
    card.id === firstId || card.id === secondId ? { ...card, isFaceUp: false } : card
  );
  return {
    state: {
      ...state,
      cards: resetCards,
      flips: nextFlips,
      moves: state.moves + 1,
      openedCardIds: []
    },
    event: { type: "mismatch", cardIds: [firstId, secondId] }
  };
}

export function toRoundResult(input: RoundResultInput): GameRoundResult {
  if (!input.state.completedAtMs) {
    throw new Error("Round is not complete");
  }

  const durationMs = Math.max(1, input.state.completedAtMs - input.state.startedAtMs);
  const accuracy = input.state.moves === 0 ? 0 : input.state.matchesFound / input.state.moves;
  const speed = input.state.matchesFound / (durationMs / 1000);
  const mistakes = Math.max(0, input.state.moves - input.state.matchesFound);

  const metrics: PerformanceMetrics = {
    accuracy,
    speed,
    mistakes,
    hintsUsed: input.hintsUsed
  };

  return {
    id: `${input.sessionId}:round-${input.roundIndex}`,
    sessionId: input.sessionId,
    roundIndex: input.roundIndex,
    difficulty: input.difficulty,
    durationMs,
    moves: input.state.moves,
    matchesFound: input.state.matchesFound,
    metrics,
    completedAtIso: new Date(input.state.completedAtMs).toISOString()
  };
}

function shuffleCards(cards: MemoryCard[], seed: number): MemoryCard[] {
  const result = [...cards];
  const random = mulberry32(seed);
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function mulberry32(seed: number): () => number {
  let t = seed + 0x6d2b79f5;
  return () => {
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
