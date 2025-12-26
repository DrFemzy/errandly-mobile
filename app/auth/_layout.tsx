import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Stack } from "expo-router";

export default function AuthLayout() {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.background,
        },
        headerTintColor: colors.text,
        headerTitleStyle: {
          fontWeight: "bold",
        },
        headerShadowVisible: false, // Clean look
        headerTitle: "", // Hide default title for a cleaner custom look if needed, or set per screen
      }}
    >
      <Stack.Screen name="signup" options={{ headerTitle: "" }} />
      <Stack.Screen name="signin" options={{ headerTitle: "" }} />
    </Stack>
  );
}
