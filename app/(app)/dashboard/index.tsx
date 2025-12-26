import { Button } from "@/components/Button";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useFetchNetRunnerProfile } from "@/hooks/useNetrunner";
import { useAuthStore } from "@/store/authStore";
import { router } from "expo-router";
import { ScrollView, StyleSheet, View } from "react-native";

export default function DashboardScreen() {
  const { user, logout } = useAuthStore();
  const { data: netrunner, isLoading: isLoadingNetrunner } =
    useFetchNetRunnerProfile();
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  const handleLogout = () => {
    logout();
    router.replace("/auth/signin");
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <ThemedText type="title" style={styles.greeting}>
          Hello, {user?.firstName || "User"}!
        </ThemedText>

        <View style={styles.card}>
          <ThemedText type="subtitle">Your Stats</ThemedText>
          <ThemedText>Email: {user?.email}</ThemedText>
          <ThemedText>
            Status: {user?.isOnboarded ? "Active" : "Pending Onboarding"}
          </ThemedText>
        </View>

        <View style={styles.card}>
          <ThemedText type="subtitle">NetRunner Profile</ThemedText>
          {isLoadingNetrunner ? (
            <ThemedText>Loading profile...</ThemedText>
          ) : netrunner ? (
            <View>
              <ThemedText>Status: {netrunner.status || "Active"}</ThemedText>
              {/* Display more netrunner stats here */}
            </View>
          ) : (
            <View>
              <ThemedText style={{ marginBottom: 10 }}>
                You are not a NetRunner yet.
              </ThemedText>
              <Button
                title="Apply to contain Errors"
                onPress={() => router.push("./netrunner")}
              />
            </View>
          )}
        </View>

        <Button title="Logout" onPress={handleLogout} variant="secondary" />
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 24,
    paddingTop: 60,
    gap: 24,
  },
  greeting: {
    fontSize: 32,
  },
  card: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ccc", // Should use theme border color
    gap: 8,
  },
});
