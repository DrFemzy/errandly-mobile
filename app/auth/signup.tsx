import { Button } from "@/components/Button";
import { Checkbox } from "@/components/Checkbox";
import { GoogleAuthButton } from "@/components/GoogleAuthButton";
import { Input } from "@/components/Input";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useUserGoogleLogin, useUserRegister } from "@/hooks/useUser";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import Toast from "react-native-toast-message";

interface UserRegisterInput {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  birthday: string;
  password: string;
  confirmPassword: string | undefined;
}

export default function SignUpScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? "light";
  const colors = Colors[colorScheme];

  const [agreed, setAgreed] = useState(false);

  const [formData, setFormData] = useState<UserRegisterInput>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    birthday: "",
    password: "",
    confirmPassword: "",
  });

  const { mutate: register, isPending: isRegisterLoading } = useUserRegister();
  const { mutate: googleLogin, isPending: isGoogleLoading } =
    useUserGoogleLogin();

  const handleSignUp = () => {
    if (!agreed) {
      Toast.show({
        type: "error",
        text1: "Terms Required",
        text2: "Please agree to the terms.",
      });
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      Toast.show({
        type: "error",
        text1: "Password Mismatch",
        text2: "Passwords do not match.",
      });
      return;
    }
    formData.confirmPassword = undefined;
    register(formData);
  };

  const handleGoogleSignUp = () => {
    // TODO: Implement Google SigIn
    console.log("Google Sign Up");
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ThemedText type="title" style={styles.headerTitle}>
          Create your{" "}
          <ThemedText type="title" style={{ color: colors.primary }}>
            Errandly
          </ThemedText>{" "}
          account
        </ThemedText>

        <GoogleAuthButton
          onPress={handleGoogleSignUp}
          disabled={isGoogleLoading || isRegisterLoading}
        />

        <View style={styles.divider}>
          <ThemedText style={styles.orText}>OR</ThemedText>
        </View>

        <View style={styles.row}>
          <View style={styles.flex1}>
            <Input
              label="First name"
              placeholder="John"
              value={formData.firstName}
              onChangeText={(t) => setFormData({ ...formData, firstName: t })}
            />
          </View>
          <View style={styles.flex1}>
            <Input
              label="Last name"
              placeholder="Doe"
              value={formData.lastName}
              onChangeText={(t) => setFormData({ ...formData, lastName: t })}
            />
          </View>
        </View>

        <Input
          label="Email"
          placeholder="your@example.com"
          keyboardType="email-address"
          value={formData.email}
          onChangeText={(t) => setFormData({ ...formData, email: t })}
          autoCapitalize="none"
        />

        <View style={styles.row}>
          <View style={styles.flex1}>
            <Input
              label="Phone"
              placeholder="+234 801 234 5678"
              keyboardType="phone-pad"
              value={formData.phone}
              onChangeText={(t) => setFormData({ ...formData, phone: t })}
            />
          </View>
          <View style={styles.flex1}>
            <Input
              label="Birthday"
              placeholder="mm/dd/yyyy"
              value={formData.birthday}
              onChangeText={(t) => setFormData({ ...formData, birthday: t })}
            />
          </View>
        </View>

        <View style={styles.row}>
          <View style={styles.flex1}>
            <Input
              label="Password"
              placeholder="Min 8 characters"
              secureTextEntry
              value={formData.password}
              onChangeText={(t) => setFormData({ ...formData, password: t })}
            />
          </View>
          <View style={styles.flex1}>
            <Input
              label="Confirm password"
              placeholder=""
              secureTextEntry
              value={formData.confirmPassword}
              onChangeText={(t) =>
                setFormData({ ...formData, confirmPassword: t })
              }
            />
          </View>
        </View>

        <View style={styles.termsContainer}>
          <Checkbox
            checked={agreed}
            onPress={() => setAgreed(!agreed)}
            label={
              <ThemedText style={styles.termsText}>
                Agree to{" "}
                <ThemedText type="defaultSemiBold" style={styles.linkText}>
                  Terms & Privacy
                </ThemedText>
                {"\n"}
                <ThemedText style={styles.termsSubText}>
                  I accept the Terms and Privacy
                </ThemedText>
              </ThemedText>
            }
          />
        </View>

        <Button
          title="Create account"
          onPress={handleSignUp}
          disabled={!agreed || isRegisterLoading || isGoogleLoading}
          loading={isRegisterLoading}
        />

        <View style={styles.footer}>
          <ThemedText style={styles.footerText}>
            Already have an account?{" "}
          </ThemedText>
          <Link href="/auth/signin">
            <ThemedText
              type="defaultSemiBold"
              style={{ color: colors.primary }}
            >
              Sign in
            </ThemedText>
          </Link>
        </View>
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
    paddingTop: 10,
  },
  headerTitle: {
    fontSize: 24,
    marginBottom: 24,
    textAlign: "center",
  },
  divider: {
    alignItems: "center",
    marginVertical: 16,
  },
  orText: {
    opacity: 0.5,
  },
  row: {
    flexDirection: "row",
    gap: 16,
  },
  flex1: {
    flex: 1,
  },
  termsContainer: {
    marginVertical: 16,
  },
  termsText: {
    fontSize: 14,
  },
  termsSubText: {
    fontSize: 12,
    opacity: 0.6,
  },
  linkText: {
    textDecorationLine: "underline",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 24,
  },
  footerText: {
    opacity: 0.7,
  },
});
