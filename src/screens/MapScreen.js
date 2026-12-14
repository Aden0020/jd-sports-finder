import { StyleSheet, Text, View } from "react-native";
import MapView, { Callout, Marker } from "react-native-maps";

import { STORES } from "../data/stores";

// Centreret så alle tre butikker (Aarhus, København) er synlige med det samme.
const DENMARK_REGION = {
  latitude: 56.0,
  longitude: 10.9,
  latitudeDelta: 4.5,
  longitudeDelta: 4.5,
};

export default function MapScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <MapView style={styles.map} initialRegion={DENMARK_REGION}>
        {STORES.map((store) => (
          <Marker key={store.id} coordinate={store.coordinate} title={store.name}>
            <Callout
              onPress={() => navigation.navigate("StoreDetail", { storeId: store.id })}
            >
              <View style={styles.callout}>
                <Text style={styles.calloutTitle}>{store.name}</Text>
                <Text style={styles.calloutAction}>Tryk for detaljer ›</Text>
              </View>
            </Callout>
          </Marker>
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  callout: { width: 170 },
  calloutTitle: { fontWeight: "600", marginBottom: 4 },
  calloutAction: { color: "#0a66c2", fontSize: 12 },
});
