import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Animated,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Mail, LockKeyhole, Eye, EyeOff, Home, Globe } from "lucide-react-native";

export default function LoginScreen() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const shakeAnim = useRef(new Animated.Value(0)).current;

  const shake = () => {
    Animated.sequence([
      Animated.timing(shakeAnim, {
        toValue: 10,
        duration: 60,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: -10,
        duration: 60,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: 6,
        duration: 60,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: -6,
        duration: 60,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: 0,
        duration: 60,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      shake();
      Alert.alert(
        "Oops! Fields Empty 🚫",
        "Please enter your email and password to login.",
      );
      return;
    }

    setLoading(true);
    try {
      const raw = await AsyncStorage.getItem("smartnote_user");

      // No account registered at all
      if (!raw) {
        shake();
        Alert.alert(
          "No Account Found 🔍",
          "You don't have an account yet. Please register first to access SmartNote.",
          [
            { text: "Cancel", style: "cancel" },
            {
              text: "Register Now",
              onPress: () => router.push("/register"),
            },
          ],
        );
        return;
      }

      const user = JSON.parse(raw);

      // Wrong credentials
      if (
        user.email.toLowerCase() !== email.trim().toLowerCase() ||
        user.password !== password
      ) {
        shake();
        Alert.alert(
          "Login Failed ❌",
          "Email or password is incorrect. Please check your credentials.",
          [{ text: "Try Again" }],
        );
        return;
      }

      // Success — mark as logged in
      await AsyncStorage.setItem("smartnote_logged_in", "true");

      Alert.alert(
        `Welcome back, ${user.name}! 👋`,
        "You have successfully logged in.",
        [
          {
            text: "Let's Go!",
            onPress: () => router.replace("/(tabs)"),
          },
        ],
      );
    } catch (e) {
      Alert.alert("Error", "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    const raw = await AsyncStorage.getItem("smartnote_user");
    if (!raw) {
      Alert.alert(
        "No Account Found",
        "You don't have a registered account yet.",
        [
          { text: "Cancel", style: "cancel" },
          { text: "Register", onPress: () => router.push("/register") },
        ],
      );
      return;
    }
    Alert.alert(
      "Reset Password",
      "A password reset link would be sent to your registered email. (Demo: check your registered data in the app storage)",
    );
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <StatusBar barStyle="dark-content" backgroundColor="#eef2f7" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Top gradient blob */}
        <View style={styles.topBlob} />
        <View style={styles.bottomBlob} />

        {/* Logo */}
        <View style={styles.logoContainer}>
          <View style={styles.logoBg}>
            <View style={styles.logoDoc}>
              <View style={styles.logoLine} />
              <View style={[styles.logoLine, { width: "60%" }]} />
              <View style={[styles.logoLine, { width: "80%" }]} />
            </View>
          </View>
          <Text style={styles.appName}>SmartNote</Text>
          <Text style={styles.appTagline}>
            Your thoughts, refined and organized.
          </Text>
        </View>

        {/* Card */}
        <Animated.View
          style={[styles.card, { transform: [{ translateX: shakeAnim }] }]}
        >
          {/* Email */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Email</Text>
            <View style={styles.inputRow}>
              <Mail size={20} color="#b0bec5" />
              <TextInput
                style={styles.input}
                placeholder="name@company.com"
                placeholderTextColor="#b0bec5"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
          </View>

          {/* Password */}
          <View style={styles.fieldGroup}>
            <View style={styles.labelRow}>
              <Text style={styles.label}>Password</Text>
              <TouchableOpacity onPress={handleForgotPassword}>
                <Text style={styles.forgot}>Forgot?</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.inputRow}>
              <LockKeyhole size={20} color="#b0bec5" />
              <TextInput
                style={styles.input}
                placeholder="••••••••"
                placeholderTextColor="#b0bec5"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPass}
              />
              <TouchableOpacity onPress={() => setShowPass(!showPass)}>
                {showPass ? (
                  <EyeOff size={20} color="#3b82f6" />
                ) : (
                  <Eye size={20} color="#b0bec5" />
                )}
              </TouchableOpacity>
            </View>
          </View>

          {/* Login Button */}
          <TouchableOpacity
            style={[styles.btnPrimary, loading && styles.btnDisabled]}
            activeOpacity={0.85}
            onPress={handleLogin}
            disabled={loading}
          >
            <Text style={styles.btnPrimaryText}>
              {loading ? "Logging in..." : "Login"}
            </Text>
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.orContainer}>
            <View style={styles.orLine} />
            <Text style={styles.orText}>OR</Text>
            <View style={styles.orLine} />
          </View>

          {/* Google Button */}
          <TouchableOpacity style={styles.btnGoogle} activeOpacity={0.85}>
            <Globe size={20} color="#1a2e5a" />
            <Text style={styles.btnGoogleText}>Login with Google</Text>
          </TouchableOpacity>
        </Animated.View>
        {/* Footer */}
        <View style={styles.footerRow}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => router.push("/register")}>
            <Text style={styles.footerLink}>Sign up</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: "#eef2f7",
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 48,
    alignItems: "center",
  },

  topBlob: {
    position: "absolute",
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: "rgba(59,130,246,0.08)",
    top: -80,
    right: -60,
  },
  bottomBlob: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "rgba(96,165,250,0.07)",
    bottom: 60,
    left: -40,
  },

  logoContainer: {
    alignItems: "center",
    marginTop: 72,
    marginBottom: 32,
  },
  logoBg: {
    width: 64,
    height: 64,
    borderRadius: 18,
    backgroundColor: "#3b82f6",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
    shadowColor: "#3b82f6",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
  logoDoc: {
    width: 30,
    height: 36,
    backgroundColor: "white",
    borderRadius: 4,
    padding: 6,
    justifyContent: "center",
  },
  logoLine: {
    height: 3,
    width: "100%",
    backgroundColor: "#3b82f6",
    borderRadius: 2,
    marginBottom: 4,
  },
  appName: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1a2e5a",
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  appTagline: {
    fontSize: 13,
    color: "#78909c",
    fontWeight: "400",
  },

  card: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 28,
    shadowColor: "#1a2e5a",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 8,
    gap: 18,
  },

  fieldGroup: {
    gap: 8,
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1a2e5a",
  },
  labelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  forgot: {
    fontSize: 13,
    fontWeight: "600",
    color: "#3b82f6",
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f0f4f8",
    borderRadius: 14,
    paddingHorizontal: 16,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 12, // Jarak teks dari ikon
    fontSize: 15,
    color: "#1a2e5a",
  },
  eyeBtn: {
    padding: 4,
  },
  eyeText: {
    fontSize: 16,
  },

  btnPrimary: {
    backgroundColor: "#3b82f6",
    paddingVertical: 17,
    borderRadius: 50,
    alignItems: "center",
    shadowColor: "#3b82f6",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 8,
  },
  btnDisabled: {
    opacity: 0.65,
  },
  btnPrimaryText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.3,
  },

  orContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  orLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#e8edf2",
  },
  orText: {
    fontSize: 11,
    color: "#b0bec5",
    fontWeight: "600",
    letterSpacing: 1,
  },

  btnGoogle: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    paddingVertical: 15,
    borderRadius: 50,
    gap: 12,
    borderWidth: 1,
    borderColor: "#e8edf2",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  btnGoogleText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1a2e5a",
  },

  footerRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 28,
  },
  footerText: {
    fontSize: 14,
    color: "#78909c",
  },
  footerLink: {
    fontSize: 14,
    fontWeight: "700",
    color: "#3b82f6",
  },
});
