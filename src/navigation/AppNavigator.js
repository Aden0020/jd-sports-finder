import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import ListScreen from "../screens/ListScreen";
import MapScreen from "../screens/MapScreen";
import StoreDetailScreen from "../screens/StoreDetailScreen";

const Tab = createBottomTabNavigator();
const MapStack = createNativeStackNavigator();
const ListStack = createNativeStackNavigator();

// Hver fane har sin egen stack, så "Butiksdetaljer" får sin egen header
// og tilbage-knap uanset om man kom fra kortet eller listen.
function MapStackScreen() {
  return (
    <MapStack.Navigator>
      <MapStack.Screen name="Kort" component={MapScreen} />
      <MapStack.Screen
        name="StoreDetail"
        component={StoreDetailScreen}
        options={{ title: "Butiksdetaljer" }}
      />
    </MapStack.Navigator>
  );
}

function ListStackScreen() {
  return (
    <ListStack.Navigator>
      <ListStack.Screen
        name="Liste"
        component={ListScreen}
        options={{ title: "Alle butikker" }}
      />
      <ListStack.Screen
        name="StoreDetail"
        component={StoreDetailScreen}
        options={{ title: "Butiksdetaljer" }}
      />
    </ListStack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{ headerShown: false }}>
        <Tab.Screen name="KortTab" component={MapStackScreen} options={{ title: "Kort" }} />
        <Tab.Screen name="ListeTab" component={ListStackScreen} options={{ title: "Liste" }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
