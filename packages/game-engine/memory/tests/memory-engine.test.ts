import { describe, expect, it } from "vitest";

import { flipMemoryCard, startMemoryRound, toRoundResult } from "../src/index.js";

describe("memory engine", () => {
  it("shuffles deterministically with same seed", () => {
    const first = startMemoryRound({ pairCount: 4, seed: 42, startedAtMs: 0 });
    const second = startMemoryRound({ pairCount: 4, seed: 42, startedAtMs: 0 });

    expect(first.cards.map((card) => card.id)).toEqual(second.cards.map((card) => card.id));
  });

  it("tracks match and round completion", () => {
    const round = startMemoryRound({
      pairCount: 2,
      seed: 7,
      startedAtMs: 100,
      faces: ["a", "b"]
    });

    const byPair = new Map<string, string[]>();
    for (const card of round.cards) {
      const current = byPair.get(card.pairId) ?? [];
      byPair.set(card.pairId, [...current, card.id]);
    }

    const pairIds = [...byPair.values()];
    const [pairOne, pairTwo] = pairIds;

    let s = flipMemoryCard(round, pairOne[0], 110).state;
    s = flipMemoryCard(s, pairOne[1], 120).state;
    s = flipMemoryCard(s, pairTwo[0], 130).state;
    const end = flipMemoryCard(s, pairTwo[1], 150);

    expect(end.event.type).toBe("round-complete");
    expect(end.state.matchesFound).toBe(2);
    expect(end.state.completedAtMs).toBe(150);
  });

  it("exports round result metrics", () => {
    const round = startMemoryRound({
      pairCount: 2,
      seed: 1,
      startedAtMs: 0,
      faces: ["a", "b"]
    });

    const [first, second, third, fourth] = round.cards;
    let s = flipMemoryCard(round, first.id, 100).state;
    s = flipMemoryCard(s, third.id, 200).state;
    s = flipMemoryCard(s, second.id, 300).state;
    s = flipMemoryCard(s, first.id, 400).state;
    s = flipMemoryCard(s, third.id, 500).state;
    s = flipMemoryCard(s, fourth.id, 600).state;

    const result = toRoundResult({
      state: s,
      sessionId: "sess-1",
      roundIndex: 1,
      difficulty: 2,
      hintsUsed: 1
    });

    expect(result.metrics.hintsUsed).toBe(1);
    expect(result.moves).toBeGreaterThan(0);
    expect(result.metrics.accuracy).toBeLessThanOrEqual(1);
  });
});
