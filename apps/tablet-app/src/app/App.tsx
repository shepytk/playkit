import { Pressable, SafeAreaView, ScrollView, Text, View } from "react-native";

import { MemoryCardGrid } from "../features/memory-garden/components/MemoryCardGrid.js";
import { StatPill } from "../features/memory-garden/components/StatPill.js";
import { styles } from "../features/memory-garden/styles.js";
import { useMemoryGarden } from "../features/memory-garden/useMemoryGarden.js";

export default function App() {
  const {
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
  } = useMemoryGarden();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <Text style={styles.title}>Playkit</Text>
          <Text style={styles.subtitle}>Memory Garden</Text>
          <Text style={styles.bodyText}>{message}</Text>
        </View>

        <View style={styles.row}>
          <StatPill label="Round" value={String(roundIndex)} />
          <StatPill label="Difficulty" value={String(difficulty)} />
          <StatPill label="Pairs" value={String(round.totalPairs)} />
        </View>

        <View style={styles.row}>
          <StatPill label="Moves" value={String(round.moves)} />
          <StatPill label="Matches" value={String(round.matchesFound)} />
          <StatPill label="Mistakes" value={String(Math.max(0, mistakes))} />
        </View>

        <MemoryCardGrid
          round={round}
          temporarilyRevealedIds={temporarilyRevealedIds}
          inputLocked={inputLocked}
          onCardPress={onCardPress}
        />

        <View style={styles.controls}>
          <Pressable onPress={onUseHint} style={styles.secondaryButton} disabled={inputLocked}>
            <Text style={styles.secondaryButtonText}>Use Hint ({hintsUsed})</Text>
          </Pressable>
          <Pressable onPress={onRestartRound} style={styles.secondaryButton} disabled={inputLocked}>
            <Text style={styles.secondaryButtonText}>Restart Round</Text>
          </Pressable>
          <Pressable
            onPress={onNextRound}
            style={[styles.primaryButton, !isRoundComplete || inputLocked ? styles.buttonDisabled : null]}
            disabled={!isRoundComplete || inputLocked}
          >
            <Text style={styles.primaryButtonText}>Next Round ({recommendation.nextDifficulty})</Text>
          </Pressable>
        </View>

        <View style={styles.panel}>
          <Text style={styles.panelTitle}>Progress Tracking</Text>
          <Text style={styles.bodyText}>Completed rounds: {history.length}</Text>
          <Text style={styles.bodyText}>Hint count this round: {hintsUsed}</Text>
          <Text style={styles.bodyText}>Adaptive reason: {recommendation.reason}</Text>
          {history.length > 0 ? (
            <Text style={styles.bodyText}>
              Last accuracy: {history[history.length - 1].metrics.accuracy.toFixed(2)} | Last speed: {history[history.length - 1].metrics.speed.toFixed(2)}
            </Text>
          ) : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
