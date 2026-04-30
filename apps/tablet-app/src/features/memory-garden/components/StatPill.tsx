import { Text, View } from "react-native";

import { styles } from "../styles.js";

interface StatPillProps {
  label: string;
  value: string;
}

export function StatPill(props: StatPillProps) {
  return (
    <View style={styles.pill}>
      <Text style={styles.pillLabel}>{props.label}</Text>
      <Text style={styles.pillValue}>{props.value}</Text>
    </View>
  );
}
