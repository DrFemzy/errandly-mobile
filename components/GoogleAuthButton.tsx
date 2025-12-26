import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface GoogleAuthButtonProps {
  onPress: () => void;
  text?: string;
  disabled?: boolean;
}

export function GoogleAuthButton({
  onPress,
  text = "Continue with Google",
  disabled,
}: GoogleAuthButtonProps) {
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  return (
    <TouchableOpacity
      style={[
        styles.container,
        { backgroundColor: colors.background, borderColor: colors.border },
      ]}
      onPress={onPress}
      activeOpacity={0.8}
      disabled={disabled}
    >
      <View style={[styles.content, disabled && { opacity: 0.5 }]}>
        {/* Placeholder for Google Icon - using text 'G' for now or could use an icon library if available */}
        <Text style={styles.icon}>G</Text>
        <Text style={[styles.text, { color: colors.text }]}>{text}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 50,
    borderRadius: 25, // Pill shape as per design often used for Google buttons, or rounded rectangle matching inputs
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    marginVertical: 8,
    borderWidth: 1,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  icon: {
    fontSize: 18,
    fontWeight: "bold",
  },
  text: {
    fontSize: 16,
    fontWeight: "500",
  },
});
