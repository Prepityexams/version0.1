import { Text, View } from "react-native";

export default function Index() {
  // TODO(tokens): Use the shared palette when packages/tokens is available.
  return (
    <View
      className="flex-1 items-center justify-center gap-2 bg-white p-6 dark:bg-neutral-950"
      testID="app-shell"
    >
      <Text
        accessibilityRole="header"
        className="text-center text-4xl font-bold text-neutral-950 dark:text-neutral-50"
      >
        Prepity
      </Text>
      <Text className="text-center text-base text-neutral-600 dark:text-neutral-300">
        Exam prep is on its way.
      </Text>
    </View>
  );
}
