import { Linking, Pressable, StyleSheet, Text, View } from "react-native";

import { getFullAddress, getStoreById } from "../data/stores";

export default function StoreDetailScreen({ route }) {
  const { storeId } = route.params;
  const store = getStoreById(storeId);

  const openDirections = () => {
    const { latitude, longitude } = store.coordinate;
    const label = encodeURIComponent(store.name);
    const url = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}&query_place_id=${label}`;
    Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.name}>{store.name}</Text>
      {store.mall ? <Text style={styles.mall}>{store.mall}</Text> : null}
      <Text style={styles.address}>{getFullAddress(store)}</Text>

      {store.phone ? <Text style={styles.detailLine}>{store.phone}</Text> : null}

      <Text style={styles.sectionTitle}>Åbningstider</Text>
      {store.hours.map((entry) => (
        <Text key={entry.days} style={styles.detailLine}>
          {entry.days}: {entry.time}
        </Text>
      ))}

      <Pressable style={styles.button} onPress={openDirections}>
        <Text style={styles.buttonText}>Vis rutevejledning</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  name: { fontSize: 22, fontWeight: "700", marginBottom: 4 },
  mall: { fontSize: 16, color: "#555", marginBottom: 8 },
  address: { fontSize: 16, marginBottom: 16 },
  sectionTitle: { fontSize: 16, fontWeight: "600", marginTop: 12, marginBottom: 6 },
  detailLine: { fontSize: 15, marginBottom: 2 },
  button: {
    marginTop: 24,
    backgroundColor: "#111",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "600", fontSize: 16 },
});
