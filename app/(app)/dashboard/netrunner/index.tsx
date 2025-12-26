import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { StyleSheet } from "react-native";

export default function NetrunnerScreen() {
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">NetRunner Application</ThemedText>
      <ThemedText>Application form goes here...</ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 60,
  },
});
