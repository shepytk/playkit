import { useEffect, useMemo, useRef, useState } from "react";

import { recommendMemoryDifficulty } from "@okg/ai";
import { MEMORY_GARDEN_FACES } from "@okg/content";
import type { GameRoundResult } from "@okg/data";
import { flipMemoryCard, startMemoryRound, toRoundResult, type MemoryRoundState } from "@okg/game-engine-memory";

import { MISMATCH_REVEAL_MS, PAIRS_PER_ROUND } from "./constants.js";
import { bootstrapMemoryStore } from "./storage.js";

const { dataStore, learnerProfile, memorySession } = bootstrapMemoryStore();

export function useMemoryGarden() {
  const existingHistory = dataStore.listRoundResultsBySession(memorySession.id);

  const [roundIndex, setRoundIndex] = useState(1);
  const [difficulty, setDifficulty] = useState(2);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [history, setHistory] = useState<GameRoundResult[]>(existingHistory);
  const [message, setMessage] = useState("Find all pairs in the Memory Garden.");
  const [temporarilyRevealedIds, setTemporarilyRevealedIds] = useState<string[]>([]);
  const [inputLocked, setInputLocked] = useState(false);

  const mismatchTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [round, setRound] = useState<MemoryRoundState>(() => createRound(difficulty, roundIndex));

  const recommendation = useMemo(
    () => recommendMemoryDifficulty(learnerProfile, history.slice(-5), difficulty),
    [history, difficulty]
  );

  useEffect(() => {
    return () => {
      if (mismatchTimeoutRef.current) {
        clearTimeout(mismatchTimeoutRef.current);
        mismatchTimeoutRef.current = null;
      }
    };
  }, []);

  const mistakes = round.moves - round.matchesFound;
  const isRoundComplete = round.matchesFound === round.totalPairs;

  function onCardPress(cardId: string) {
    if (isRoundComplete || inputLocked) {
      return;
    }

    const result = flipMemoryCard(round, cardId, Date.now());
    setRound(result.state);

    if (result.event.type === "first-flip") {
      setMessage("Nice start. Find the matching card.");
    }

    if (result.event.type === "match") {
      setMessage("Great match.");
    }

    if (result.event.type === "mismatch") {
      setMessage("Not a pair yet. Watch closely before they flip back.");
      setInputLocked(true);
      setTemporarilyRevealedIds(result.event.cardIds);
      if (mismatchTimeoutRef.current) {
        clearTimeout(mismatchTimeoutRef.current);
      }
      mismatchTimeoutRef.current = setTimeout(() => {
        setTemporarilyRevealedIds([]);
        setInputLocked(false);
      }, MISMATCH_REVEAL_MS);
    }

    if (result.event.type === "ignored") {
      setMessage("Pick a different card.");
    }

    if (result.event.type === "round-complete") {
      if (mismatchTimeoutRef.current) {
        clearTimeout(mismatchTimeoutRef.current);
        mismatchTimeoutRef.current = null;
      }
      setTemporarilyRevealedIds([]);
      setInputLocked(false);

      const finalResult = toRoundResult({
        state: result.state,
        sessionId: memorySession.id,
        roundIndex,
        difficulty,
        hintsUsed
      });
      dataStore.saveRoundResult(finalResult);
      setHistory(dataStore.listRoundResultsBySession(memorySession.id));
      setMessage("Round complete. Ready for the next garden.");
    }
  }

  function onUseHint() {
    if (isRoundComplete || inputLocked) {
      return;
    }
    setHintsUsed((value) => value + 1);
    setMessage("Hint: scan one corner first, then move row by row.");
  }

  function onNextRound() {
    const nextDifficulty = recommendation.nextDifficulty;
    const nextRoundIndex = roundIndex + 1;

    clearPendingMismatch();

    setRoundIndex(nextRoundIndex);
    setDifficulty(nextDifficulty);
    setHintsUsed(0);
    setRound(createRound(nextDifficulty, nextRoundIndex));
    setMessage("New round started. Focus on accuracy and speed.");
  }

  function onRestartRound() {
    clearPendingMismatch();

    setHintsUsed(0);
    setRound(createRound(difficulty, roundIndex));
    setMessage("Round restarted.");
  }

  function clearPendingMismatch() {
    if (mismatchTimeoutRef.current) {
      clearTimeout(mismatchTimeoutRef.current);
      mismatchTimeoutRef.current = null;
    }
    setTemporarilyRevealedIds([]);
    setInputLocked(false);
  }

  return {
    round,
    roundIndex,
    difficulty,
    hintsUsed,
    history,
    message,
    recommendation,
    mistakes,
    isRoundComplete,
    inputLocked,
    temporarilyRevealedIds,
    onCardPress,
    onUseHint,
    onNextRound,
    onRestartRound
  };
}

function createRound(difficulty: number, roundIndex: number): MemoryRoundState {
  return startMemoryRound({
    pairCount: PAIRS_PER_ROUND,
    seed: difficulty * 1000 + roundIndex,
    startedAtMs: Date.now(),
    faces: [...MEMORY_GARDEN_FACES]
  });
}
