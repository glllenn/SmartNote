import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  StatusBar,
} from "react-native";
import { useRouter } from "expo-router";

const { width, height } = Dimensions.get("window");

export default function SplashScreen() {
  const router = useRouter();

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const btnAnim = useRef(new Animated.Value(0)).current;
  const circle1 = useRef(new Animated.Value(0)).current;
  const circle2 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(circle1, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(circle2, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 700,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(btnAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a3a6b" />

      {/* Background decorative circles */}
      <Animated.View
        style={[
          styles.circle1,
          {
            opacity: circle1,
            transform: [
              {
                scale: circle1.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.5, 1],
                }),
              },
            ],
          },
        ]}
      />
      <Animated.View
        style={[
          styles.circle2,
          {
            opacity: circle2,
            transform: [
              {
                scale: circle2.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0.5, 1],
                }),
              },
            ],
          },
        ]}
      />
      <Animated.View
        style={[
          styles.circle3,
          {
            opacity: circle2,
          },
        ]}
      />

      {/* Logo & Tagline */}
      <Animated.View
        style={[
          styles.heroContainer,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        {/* Icon */}
        <View style={styles.iconWrapper}>
          <View style={styles.iconBg}>
            <View style={styles.iconDoc}>
              <View style={styles.iconLine} />
              <View style={[styles.iconLine, { width: "60%" }]} />
              <View style={[styles.iconLine, { width: "80%" }]} />
            </View>
          </View>
        </View>

        <Text style={styles.appName}>SmartNote</Text>
        <Text style={styles.tagline}>
          Your thoughts, refined and organized.
        </Text>

        <View style={styles.divider} />

        <Text style={styles.subText}>
          Capture ideas, build knowledge,{"\n"}and stay effortlessly organized.
        </Text>
      </Animated.View>

      {/* Buttons */}
      <Animated.View style={[styles.btnContainer, { opacity: btnAnim }]}>
        <TouchableOpacity
          style={styles.btnPrimary}
          activeOpacity={0.85}
          onPress={() => router.push("/register")}
        >
          <Text style={styles.btnPrimaryText}>Get Started</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.btnSecondary}
          activeOpacity={0.85}
          onPress={() => router.push("/login")}
        >
          <Text style={styles.btnSecondaryText}>I already have an account</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Footer */}
      <Animated.View style={[styles.footer, { opacity: btnAnim }]}>
        <Text style={styles.footerText}>
          SmartNote © 2025 · All rights reserved
        </Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f2557",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },

  // Decorative circles
  circle1: {
    position: "absolute",
    width: width * 0.9,
    height: width * 0.9,
    borderRadius: width * 0.45,
    backgroundColor: "rgba(59, 130, 246, 0.15)",
    top: -width * 0.2,
    right: -width * 0.2,
  },
  circle2: {
    position: "absolute",
    width: width * 0.7,
    height: width * 0.7,
    borderRadius: width * 0.35,
    backgroundColor: "rgba(96, 165, 250, 0.10)",
    bottom: height * 0.1,
    left: -width * 0.15,
  },
  circle3: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "rgba(147, 197, 253, 0.08)",
    bottom: -40,
    right: 40,
  },

  // Hero
  heroContainer: {
    alignItems: "center",
    paddingHorizontal: 32,
    marginBottom: 56,
  },

  iconWrapper: {
    marginBottom: 24,
  },
  iconBg: {
    width: 80,
    height: 80,
    borderRadius: 22,
    backgroundColor: "rgba(255,255,255,0.12)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
  iconDoc: {
    width: 36,
    height: 44,
    backgroundColor: "white",
    borderRadius: 4,
    padding: 7,
    gap: 5,
    justifyContent: "center",
  },
  iconLine: {
    height: 3,
    width: "100%",
    backgroundColor: "#3b82f6",
    borderRadius: 2,
    marginBottom: 4,
  },

  appName: {
    fontSize: 38,
    fontWeight: "800",
    color: "#ffffff",
    letterSpacing: -1,
    marginBottom: 8,
  },
  tagline: {
    fontSize: 16,
    color: "rgba(255,255,255,0.65)",
    fontWeight: "400",
    letterSpacing: 0.2,
    marginBottom: 28,
  },
  divider: {
    width: 48,
    height: 2,
    backgroundColor: "#3b82f6",
    borderRadius: 2,
    marginBottom: 24,
  },
  subText: {
    fontSize: 14,
    color: "rgba(255,255,255,0.45)",
    textAlign: "center",
    lineHeight: 22,
    letterSpacing: 0.1,
  },

  // Buttons
  btnContainer: {
    width: "100%",
    paddingHorizontal: 32,
    gap: 14,
  },
  btnPrimary: {
    backgroundColor: "#3b82f6",
    paddingVertical: 17,
    borderRadius: 16,
    alignItems: "center",
    shadowColor: "#3b82f6",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.45,
    shadowRadius: 16,
    elevation: 10,
  },
  btnPrimaryText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  btnSecondary: {
    backgroundColor: "rgba(255,255,255,0.08)",
    paddingVertical: 17,
    borderRadius: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
  },
  btnSecondaryText: {
    color: "rgba(255,255,255,0.75)",
    fontSize: 15,
    fontWeight: "500",
    letterSpacing: 0.2,
  },

  // Footer
  footer: {
    position: "absolute",
    bottom: 32,
  },
  footerText: {
    fontSize: 11,
    color: "rgba(255,255,255,0.25)",
    letterSpacing: 0.3,
  },
});
