import { useSignUp, useSSO } from "@clerk/clerk-expo";
import * as AuthSession from "expo-auth-session";
import { useRouter } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

WebBrowser.maybeCompleteAuthSession();

export default function SignUp() {
  const { signUp, setActive, isLoaded } = useSignUp();
  const { startSSOFlow } = useSSO();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [pendingVerification, setPendingVerification] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSignUp() {
    if (!isLoaded) return;
    setLoading(true);
    setError("");
    try {
      await signUp.create({ emailAddress: email, password });
      await signUp.prepareEmailAddressVerification({ strategy: "email_code" });
      setPendingVerification(true);
    } catch (err: any) {
      setError(err.errors?.[0]?.message ?? "Sign up failed");
    } finally {
      setLoading(false);
    }
  }

  async function handleVerify() {
    if (!isLoaded) return;
    setLoading(true);
    setError("");
    try {
      const result = await signUp.attemptEmailAddressVerification({ code });
      await setActive({ session: result.createdSessionId });
    } catch (err: any) {
      setError(err.errors?.[0]?.message ?? "Verification failed");
    } finally {
      setLoading(false);
    }
  }

  const handleGoogleSignUp = useCallback(async () => {
    setGoogleLoading(true);
    setError("");

    try {
      const redirectUrl = AuthSession.makeRedirectUri();
      const { createdSessionId, setActive: setSSOActive } = await startSSOFlow({
        strategy: "oauth_google",
        redirectUrl,
      });

      if (createdSessionId && setSSOActive) {
        await setSSOActive({ session: createdSessionId });
      }
    } catch (err: any) {
      const code = err.errors?.[0]?.code;
      if (code !== "session_exists") {
        setError(err.errors?.[0]?.message ?? "Google sign up failed");
      }
    } finally {
      setGoogleLoading(false);
    }
  }, [startSSOFlow]);
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View className="flex-1 justify-center px-6 bg-white">
        <Text className="text-4xl font-bold text-center text-[#58CC02] mb-2">
          🦜 Alingo
        </Text>
        <Text className="text-base text-center text-[#777777] mb-10">
          {pendingVerification
            ? "Check your email for a code"
            : "Create your account"}
        </Text>

        {error ? (
          <Text className="text-[#FF4B4B] text-sm text-center mb-4">
            {error}
          </Text>
        ) : null}

        {!pendingVerification ? (
          <>
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor="#aaa"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="#aaa"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
            <TouchableOpacity
              className="bg-[#58CC02] rounded-2xl py-4 items-center mt-1"
              onPress={handleSignUp}
              disabled={loading}
              activeOpacity={0.85}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text className="text-white text-base font-bold">
                  Create Account
                </Text>
              )}
            </TouchableOpacity>

            {/* Divider */}
            <View className="flex-row items-center my-5">
              <View className="flex-1 h-[1px] bg-[#E5E5E5]" />
              <Text className="mx-3 text-[#777777] text-sm">or</Text>
              <View className="flex-1 h-[1px] bg-[#E5E5E5]" />
            </View>

            {/* Google Button */}
            <TouchableOpacity
              className="border-[1.5px] border-[#E5E5E5] rounded-2xl py-[14px] items-center bg-white"
              onPress={handleGoogleSignUp}
              disabled={googleLoading}
              activeOpacity={0.7}
            >
              {googleLoading ? (
                <ActivityIndicator color="#3C3C3C" />
              ) : (
                <View className="flex-row items-center gap-3">
                  <Text className="text-lg font-bold text-[#4285F4]">G</Text>
                  <Text className="text-[15px] font-semibold text-[#3C3C3C]">
                    Continue with Google
                  </Text>
                </View>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              className="mt-5 items-center"
              onPress={() => router.back()}
            >
              <Text className="text-[#1CB0F6] text-sm font-medium">
                Already have an account? Sign in
              </Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <TextInput
              style={styles.input}
              placeholder="Verification code"
              placeholderTextColor="#aaa"
              value={code}
              onChangeText={setCode}
              keyboardType="number-pad"
            />
            <TouchableOpacity
              className="bg-[#58CC02] rounded-2xl py-4 items-center mt-1"
              onPress={handleVerify}
              disabled={loading}
              activeOpacity={0.85}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text className="text-white text-base font-bold">
                  Verify Email
                </Text>
              )}
            </TouchableOpacity>
          </>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  input: {
    borderWidth: 1.5,
    borderColor: "#E5E5E5",
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    fontSize: 15,
    color: "#3C3C3C",
    backgroundColor: "#F7F7F7",
  },
});
