import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet } from "react-native";
// import { useUserOnboard } from '@/hooks/useUser'; // Assume created or use existing mechanism

export default function OnboardingScreen() {
  const router = useRouter();
  const [bio, setBio] = useState("");
  // const { mutate: onboard, isPending } = useUserOnboard();

  const handleFinish = () => {
    // onboard({ bio });
    console.log("Onboarding finished");
    router.replace("/dashboard");
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <ThemedText type="title">Welcome to Errandly!</ThemedText>
        <ThemedText>
          Let's get to know you better. (Placeholder Onboarding)
        </ThemedText>

        <Input
          label="Tell us about yourself"
          placeholder="I love running errands..."
          value={bio}
          onChangeText={setBio}
          multiline
        />

        <Button title="Get Started" onPress={handleFinish} />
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
    gap: 20,
  },
});
