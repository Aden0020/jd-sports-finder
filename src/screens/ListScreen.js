import { FlatList, StyleSheet } from "react-native";

import StoreCard from "../components/StoreCard";
import { STORES } from "../data/stores";

export default function ListScreen({ navigation }) {
  return (
    <FlatList
      style={styles.list}
      contentContainerStyle={styles.content}
      data={STORES}
      keyExtractor={(store) => store.id}
      renderItem={({ item }) => (
        <StoreCard
          store={item}
          onPress={() => navigation.navigate("StoreDetail", { storeId: item.id })}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: { flex: 1, backgroundColor: "#f2f2f2" },
  content: { paddingVertical: 12 },
});
