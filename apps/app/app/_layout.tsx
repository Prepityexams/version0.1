import "../global.css";

import { Stack } from "expo-router";
import { View, useColorScheme } from "react-native";
import {
  initialWindowMetrics,
  SafeAreaProvider,
} from "react-native-safe-area-context";

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <View className={colorScheme === "dark" ? "dark flex-1" : "flex-1"}>
        <Stack>
          <Stack.Screen
            name="index"
            options={{ headerShown: false, title: "Prepity" }}
          />
        </Stack>
      </View>
    </SafeAreaProvider>
  );
}
