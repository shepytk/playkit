import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f7e8"
  },
  content: {
    padding: 16,
    paddingBottom: 32
  },
  hero: {
    backgroundColor: "#bddfa4",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#1f3c2d"
  },
  subtitle: {
    fontSize: 18,
    color: "#2d5a43"
  },
  bodyText: {
    fontSize: 14,
    color: "#224232",
    marginTop: 6
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
    gap: 8
  },
  pill: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: "#d5e5ca"
  },
  pillLabel: {
    fontSize: 12,
    color: "#58725e"
  },
  pillValue: {
    fontSize: 20,
    color: "#1f3c2d",
    fontWeight: "700"
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 8,
    marginBottom: 14
  },
  card: {
    width: "31%",
    aspectRatio: 1,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
    borderWidth: 1
  },
  cardFaceDown: {
    backgroundColor: "#7ba26f",
    borderColor: "#5e8653"
  },
  cardFaceUp: {
    backgroundColor: "#ffffff",
    borderColor: "#8db383"
  },
  cardMatched: {
    backgroundColor: "#d8f0ca",
    borderColor: "#7ea86f"
  },
  cardDisabled: {
    opacity: 0.8
  },
  cardText: {
    fontSize: 16,
    color: "#1e3528",
    textTransform: "capitalize",
    fontWeight: "600"
  },
  controls: {
    marginBottom: 12
  },
  primaryButton: {
    backgroundColor: "#2f6b3d",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginTop: 10,
    alignItems: "center"
  },
  primaryButtonText: {
    color: "#ffffff",
    fontWeight: "700"
  },
  secondaryButton: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#b7cdb0",
    paddingVertical: 10,
    paddingHorizontal: 12,
    alignItems: "center",
    marginTop: 8
  },
  secondaryButtonText: {
    color: "#244733",
    fontWeight: "600"
  },
  buttonDisabled: {
    opacity: 0.5
  },
  panel: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#d5e5ca"
  },
  panelTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8
  }
});
