import { StyleSheet, View, ScrollView } from 'react-native';
import { useRouter, Link } from 'expo-router';
import { useState } from 'react';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { GoogleAuthButton } from '@/components/GoogleAuthButton';
import { Checkbox } from '@/components/Checkbox';
import { useUserLogin, useUserGoogleLogin } from '@/hooks/useUser';

export default function SignInScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];
  
  const [rememberMe, setRememberMe] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { mutate: login, isPending: isLoginLoading } = useUserLogin();
  // Placeholder for Google Auth Hook execution if logic were inside the button, 
  // but we might need to pass the handler or handle it here if the button is dumb.
  // Assuming GoogleAuthButton handles logic or we wrap it?
  // For now let's assume we pass a press handler.
  const { mutate: googleLogin, isPending: isGoogleLoading } = useUserGoogleLogin();

  const handleSignIn = () => {
    if (!email || !password) return; // Add validation toast ideally
    login({ email, password });
  };

  const handleGoogleSignIn = async () => {
     // TODO: Implement actual Google Auth Request here then call googleLogin with token
     console.log('Google Sign In Triggered');
     // Demo/Mock for now: loading state handles visual feedback
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <ThemedText type="title" style={styles.headerTitle}>Welcome back to <ThemedText type="title" style={{ color: colors.primary }}>Errandly</ThemedText></ThemedText>
        
        <GoogleAuthButton onPress={handleGoogleSignIn} disabled={isGoogleLoading || isLoginLoading} />
        
        <View style={styles.divider}>
          <ThemedText style={styles.orText}>OR</ThemedText>
        </View>

        <Input 
          label="Email" 
          placeholder="devfemzy@gmail.com" 
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
        />

        <Input 
          label="Password" 
          placeholder="........" 
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <View style={styles.optionsRow}>
          <Checkbox 
            checked={rememberMe} 
            onPress={() => setRememberMe(!rememberMe)}
            label="Remember me"
          />
          <Link href="/auth/forgot-password">
            <ThemedText style={styles.forgotText}>Forgot password?</ThemedText>
          </Link>
        </View>

        <Button 
          title="Sign in" 
          onPress={handleSignIn}
          loading={isLoginLoading}
          disabled={isLoginLoading || isGoogleLoading}
        />

        <View style={styles.footer}>
          <ThemedText style={styles.footerText}>New here? </ThemedText>
          <Link href="/auth/signup">
             <ThemedText type="defaultSemiBold" style={{ color: colors.primary }}>Create an account</ThemedText>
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
    paddingTop: 40,
  },
  headerTitle: {
    fontSize: 28,
    marginBottom: 32,
    textAlign: 'center',
    lineHeight: 36,
  },
  divider: {
    alignItems: 'center',
    marginVertical: 24,
  },
  orText: {
    opacity: 0.5,
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  forgotText: {
    textDecorationLine: 'underline',
    opacity: 0.8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  footerText: {
    opacity: 0.7,
  }
});
