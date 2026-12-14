import { Pressable, StyleSheet, Text } from "react-native";

import { getFullAddress } from "../data/stores";

export default function StoreCard({ store, onPress }) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Text style={styles.name}>{store.name}</Text>
      {store.mall ? <Text style={styles.mall}>{store.mall}</Text> : null}
      <Text style={styles.address}>{getFullAddress(store)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 2,
  },
  mall: {
    fontSize: 13,
    color: "#777",
    marginBottom: 4,
  },
  address: {
    fontSize: 14,
    color: "#555",
  },
});
