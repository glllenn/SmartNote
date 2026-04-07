import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { User, Mail, LockKeyhole, Eye, EyeOff } from "lucide-react-native";
import React, { useRef, useState } from "react";
import {
  Alert,
  Animated,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function RegisterScreen() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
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

  const validateEmail = (val: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

  const handleRegister = async () => {
    if (!name.trim() || !email.trim() || !password || !confirm) {
      shake();
      Alert.alert(
        "Incomplete",
        "Please fill in all fields before registering.",
      );
      return;
    }
    if (!validateEmail(email)) {
      shake();
      Alert.alert("Invalid Email", "Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      shake();
      Alert.alert("Weak Password", "Password must be at least 6 characters.");
      return;
    }
    if (password !== confirm) {
      shake();
      Alert.alert(
        "Password Mismatch",
        "Password and confirm password do not match.",
      );
      return;
    }

    setLoading(true);
    try {
      // Save user data to AsyncStorage
      const userData = { name: name.trim(), email: email.trim(), password };
      await AsyncStorage.setItem("smartnote_user", JSON.stringify(userData));

      Alert.alert(
        "Account Created! 🎉",
        `Welcome, ${name.trim()}! Your account has been registered. Please log in to continue.`,
        [
          {
            text: "Go to Login",
            onPress: () => router.replace("/login"),
          },
        ],
      );
    } catch (e) {
      Alert.alert("Error", "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <StatusBar barStyle="dark-content" backgroundColor="#f0f4f8" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.brand}>SmartNote</Text>
        </View>

        {/* Title */}
        <View style={styles.titleBlock}>
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>
            Begin your journey in the Digital Atelier.
          </Text>
        </View>

        {/* Form */}
        <Animated.View
          style={[styles.form, { transform: [{ translateX: shakeAnim }] }]}
        >
          {/* Name */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>NAME</Text>
            <View style={styles.inputRow}>
              <User size={20} color="#b0bec5" />
              <TextInput
                style={styles.input}
                placeholder="Glenn Marcel"
                placeholderTextColor="#b0bec5"
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
              />
            </View>
            <View style={styles.underline} />
          </View>

          {/* Email */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>EMAIL ADDRESS</Text>
            <View style={styles.inputRow}>
              <Mail size={20} color="#b0bec5" />
              <TextInput
                style={styles.input}
                placeholder="glennmarcel@gmail.com"
                placeholderTextColor="#b0bec5"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
            <View style={styles.underline} />
          </View>

          {/* Password */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>PASSWORD</Text>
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
                  <EyeOff size={20} color="#6200ee" />
                ) : (
                  <Eye size={20} color="#b0bec5" />
                )}
              </TouchableOpacity>
            </View>
            <View style={styles.underline} />
          </View>

          {/* Confirm Password */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>CONFIRM</Text>
            <View style={styles.inputRow}>
              <LockKeyhole size={20} color="#b0bec5" />
              <TextInput
                style={styles.input}
                placeholder="••••••••"
                placeholderTextColor="#b0bec5"
                value={confirm}
                onChangeText={setConfirm}
                secureTextEntry={!showConfirm}
              />
              <TouchableOpacity onPress={() => setShowConfirm(!showConfirm)}>
                {showConfirm ? (
                  <EyeOff size={20} color="#6200ee" />
                ) : (
                  <Eye size={20} color="#b0bec5" />
                )}
              </TouchableOpacity>
            </View>
            <View style={styles.underline} />
          </View>

          {/* Register Button */}
          <TouchableOpacity
            style={[styles.btnPrimary, loading && styles.btnDisabled]}
            activeOpacity={0.85}
            onPress={handleRegister}
            disabled={loading}
          >
            <Text style={styles.btnPrimaryText}>
              {loading ? "Creating Account..." : "Register"}
            </Text>
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.orContainer}>
            <View style={styles.orLine} />
            <Text style={styles.orText}>OR REGISTER WITH</Text>
            <View style={styles.orLine} />
          </View>

          {/* Google Button */}
          <TouchableOpacity style={styles.btnGoogle} activeOpacity={0.85}>
            <View style={styles.googleIconBox} />
            <Text style={styles.btnGoogleText}>Google Account</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Footer */}
        <View style={styles.footerRow}>
          <Text style={styles.footerText}>Already have an account? </Text>
          <TouchableOpacity onPress={() => router.push("/login")}>
            <Text style={styles.footerLink}>Login</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: "#f0f4f8",
  },
  scrollContent: {
    paddingBottom: 48,
    paddingHorizontal: 28,
  },

  header: {
    alignItems: "center",
    marginTop: 56,
    marginBottom: 4,
  },
  brand: {
    fontSize: 18,
    fontWeight: "800",
    color: "#1a2e5a",
    letterSpacing: 0.3,
  },

  titleBlock: {
    alignItems: "center",
    marginTop: 20,
    marginBottom: 36,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1a2e5a",
    letterSpacing: -0.5,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: "#78909c",
    fontWeight: "400",
  },

  form: {
    gap: 20,
  },

  fieldGroup: {
    gap: 8,
  },
  label: {
    fontSize: 11,
    fontWeight: "700",
    color: "#90a4ae",
    letterSpacing: 1.2,
  },
  input: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: "#000",
    paddingVertical: 5,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  icon: {
    fontSize: 16,
    width: 24,
    textAlign: "center",
  },
  eye: {
    fontSize: 16,
    paddingHorizontal: 4,
  },
  underline: {
    height: 1,
    backgroundColor: "#cfd8dc",
    marginTop: 4,
  },

  btnPrimary: {
    marginTop: 8,
    backgroundColor: "#3b82f6",
    paddingVertical: 18,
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
    marginVertical: 8,
    gap: 10,
  },
  orLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#dde3e9",
  },
  orText: {
    fontSize: 10,
    color: "#b0bec5",
    fontWeight: "600",
    letterSpacing: 1.1,
  },

  btnGoogle: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    paddingVertical: 16,
    borderRadius: 50,
    gap: 12,
    borderWidth: 1,
    borderColor: "#e8edf2",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  googleIconBox: {
    width: 20,
    height: 20,
    backgroundColor: "#1a2e5a",
    borderRadius: 4,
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
