import { Button } from "@/components/Button";
import { GoogleAuthButton } from "@/components/GoogleAuthButton";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useRouter } from "expo-router";
import { StyleSheet, View } from "react-native";

export default function WelcomeScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  return (
    <ThemedView style={styles.container}>
      <View style={styles.content}>
        <ThemedText type="title" style={styles.title}>
          Errandly
        </ThemedText>
        <ThemedText style={styles.subtitle}>
          Trusted errands on the net.
        </ThemedText>

        <View style={styles.buttons}>
          <GoogleAuthButton onPress={() => console.log("Google Auth")} />

          <View style={styles.divider}>
            <ThemedText style={styles.orText}>OR</ThemedText>
          </View>

          <Button
            title="Sign up with email"
            onPress={() => router.push("/auth/signup")}
          />

          <Button
            title="Sign in"
            variant="secondary"
            onPress={() => router.push("/auth/signin")}
          />
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
  title: {
    fontSize: 42,
    color: Colors.light.primary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 48,
    opacity: 0.8,
  },
  buttons: {
    width: "100%",
    gap: 12,
  },
  divider: {
    alignItems: "center",
    marginVertical: 12,
  },
  orText: {
    opacity: 0.5,
  },
});
