import { Pressable, Text, View } from "react-native";

import type { MemoryRoundState } from "@okg/game-engine-memory";

import { styles } from "../styles.js";

interface MemoryCardGridProps {
  round: MemoryRoundState;
  temporarilyRevealedIds: string[];
  inputLocked: boolean;
  onCardPress: (cardId: string) => void;
}

export function MemoryCardGrid(props: MemoryCardGridProps) {
  return (
    <View style={styles.grid}>
      {props.round.cards.map((card) => {
        const visible =
          card.isFaceUp ||
          card.isMatched ||
          props.temporarilyRevealedIds.includes(card.id);

        return (
          <Pressable
            key={card.id}
            onPress={() => props.onCardPress(card.id)}
            style={[
              styles.card,
              visible ? styles.cardFaceUp : styles.cardFaceDown,
              card.isMatched ? styles.cardMatched : null,
              props.inputLocked ? styles.cardDisabled : null
            ]}
            disabled={props.inputLocked}
          >
            <Text style={styles.cardText}>{visible ? card.face : "?"}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
