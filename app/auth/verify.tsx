import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useUserResendVerification, useUserVerify } from "@/hooks/useUser";
import { useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

export default function VerifyScreen() {
  // Params passed from Signup
  const { email } = useLocalSearchParams<{ email: string }>();
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  const [otp, setOtp] = useState("");

  const { mutate: verify, isPending: isVerifyLoading } = useUserVerify();
  const { mutate: resend, isPending: isResendLoading } =
    useUserResendVerification();

  const handleVerify = () => {
    if (!otp) return;
    verify({ email: email || "", otp });
  };

  const handleResend = () => {
    if (!email) return;
    resend({ email });
  };

  return (
    <ThemedView style={styles.container}>
      <View style={styles.content}>
        <ThemedText type="title" style={styles.title}>
          Verify your email
        </ThemedText>
        <ThemedText style={styles.subtitle}>
          We sent a code to{" "}
          <ThemedText type="defaultSemiBold">{email}</ThemedText>. Enter it
          below to verify your account.
        </ThemedText>

        <Input
          label="Verification Code"
          placeholder="123456"
          keyboardType="number-pad"
          value={otp}
          onChangeText={setOtp}
          maxLength={6}
        />

        <Button
          title="Verify Email"
          onPress={handleVerify}
          loading={isVerifyLoading}
          disabled={isVerifyLoading || !otp}
        />

        <Button
          title="Resend Code"
          onPress={handleResend}
          variant="secondary"
          loading={isResendLoading}
          disabled={isResendLoading || isVerifyLoading}
        />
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
    gap: 20,
  },
  title: {
    textAlign: "center",
  },
  subtitle: {
    textAlign: "center",
    marginBottom: 20,
    opacity: 0.7,
  },
});
