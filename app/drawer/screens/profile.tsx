import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Switch,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect, useRouter, useNavigation } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  Menu,
  User,
  ShieldCheck,
  Bell,
  Moon,
  LogOut,
} from "lucide-react-native";
import { DrawerActions } from "@react-navigation/native";

export default function ProfileScreen() {
  const router = useRouter();
  const navigation = useNavigation();
  const [userName, setUserName] = useState("Pengguna");
  const [userEmail, setUserEmail] = useState("");
  const [userPhoto, setUserPhoto] = useState<string | null>(null);
  const [darkMode, setDarkMode] = useState(false);

  useFocusEffect(
    useCallback(() => {
      loadUser();
    }, [])
  );

  const loadUser = async () => {
    try {
      const raw = await AsyncStorage.getItem("smartnote_user");
      if (raw) {
        const user = JSON.parse(raw);
        setUserName(user.name || "Pengguna");
        setUserEmail(user.email || "");
        setUserPhoto(user.photo || null);
      }
    } catch {}
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem("smartnote_logged_in");
    router.replace("/login");
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
          <Menu size={22} color="#3b82f6" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profil Saya</Text>
        <View style={styles.headerRight}>
          <Text style={styles.brandText}>SmartNote</Text>
          <View style={styles.headerAvatar}>
            {userPhoto ? (
              <Image source={{ uri: userPhoto }} style={styles.headerAvatarImg} />
            ) : (
              <User size={16} color="#fff" />
            )}
          </View>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Avatar section */}
        <View style={styles.avatarSection}>
          <TouchableOpacity
            style={styles.avatarWrapper}
            onPress={() => router.push("/drawer/screens/edit-profile")}
          >
            {userPhoto ? (
              <Image source={{ uri: userPhoto }} style={styles.avatar} />
            ) : (
              <Image
                source={{ uri: "https://avatar.iran.liara.run/public/31" }}
                style={styles.avatar}
              />
            )}
            <View style={styles.editBadge}>
              <Text style={styles.editBadgeText}>✏️</Text>
            </View>
          </TouchableOpacity>

          <Text style={styles.userName}>{userName}</Text>
          <Text style={styles.userEmail}>{userEmail}</Text>
          <View style={styles.premiumBadge}>
            <Text style={styles.premiumText}>PREMIUM MEMBER</Text>
          </View>
        </View>

        {/* Akun & Preferensi */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>AKUN & PREFERENSI</Text>

          <MenuItem
            icon={<User size={18} color="#3b82f6" />}
            label="Edit Profil"
            onPress={() => router.push("/drawer/screens/edit-profile")}
          />
          <MenuItem
            icon={<ShieldCheck size={18} color="#3b82f6" />}
            label="Keamanan"
            onPress={() => {}}
          />
          <MenuItem
            icon={<Bell size={18} color="#3b82f6" />}
            label="Notifikasi"
            onPress={() => {}}
          />
        </View>

        {/* Tema toggle */}
        <View style={styles.themeCard}>
          <View style={styles.themeLeft}>
            <View style={styles.themeIconBox}>
              <Moon size={18} color="#3b82f6" />
            </View>
            <View>
              <Text style={styles.themeTitle}>Tema (Gelap/Terang)</Text>
              <Text style={styles.themeSubtitle}>
                {darkMode ? "Mode Gelap Aktif" : "Mode Terang Aktif"}
              </Text>
            </View>
          </View>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{ false: "#e2e8f0", true: "#93c5fd" }}
            thumbColor={darkMode ? "#3b82f6" : "#fff"}
          />
        </View>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <LogOut size={18} color="#ef4444" />
          <Text style={styles.logoutText}>Keluar</Text>
        </TouchableOpacity>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerBrand}>SmartNote</Text>
          <Text style={styles.footerVersion}>VERSION 2.4.0 (2024)</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function MenuItem({ icon, label, onPress }: any) {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <View style={styles.menuIconBox}>{icon}</View>
      <Text style={styles.menuLabel}>{label}</Text>
      <Text style={styles.menuChevron}>›</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f0f4f8" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: "#f0f4f8",
  },
  headerTitle: { fontSize: 16, fontWeight: "700", color: "#3b82f6" },
  headerRight: { flexDirection: "row", alignItems: "center", gap: 8 },
  brandText: { fontSize: 15, fontWeight: "800", color: "#1a1a1a" },
  headerAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#3b82f6",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  headerAvatarImg: { width: 32, height: 32, borderRadius: 16 },
  scroll: { paddingBottom: 40 },
  avatarSection: { alignItems: "center", paddingTop: 20, paddingBottom: 24 },
  avatarWrapper: { position: "relative", marginBottom: 14 },
  avatar: { width: 100, height: 100, borderRadius: 50 },
  editBadge: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#3b82f6",
    justifyContent: "center",
    alignItems: "center",
  },
  editBadgeText: { fontSize: 12 },
  userName: { fontSize: 24, fontWeight: "800", color: "#1a1a1a" },
  userEmail: { fontSize: 13, color: "#64748b", marginTop: 4 },
  premiumBadge: {
    marginTop: 10,
    backgroundColor: "#eff6ff",
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 20,
  },
  premiumText: { fontSize: 11, fontWeight: "700", color: "#3b82f6", letterSpacing: 0.8 },
  section: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
  },
  sectionLabel: {
    fontSize: 10,
    fontWeight: "700",
    color: "#94a3b8",
    letterSpacing: 1,
    marginBottom: 12,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
    gap: 12,
  },
  menuIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#eff6ff",
    justifyContent: "center",
    alignItems: "center",
  },
  menuLabel: { flex: 1, fontSize: 15, fontWeight: "600", color: "#1e293b" },
  menuChevron: { fontSize: 20, color: "#94a3b8" },
  themeCard: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  themeLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  themeIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#eff6ff",
    justifyContent: "center",
    alignItems: "center",
  },
  themeTitle: { fontSize: 15, fontWeight: "600", color: "#1e293b" },
  themeSubtitle: { fontSize: 12, color: "#94a3b8", marginTop: 2 },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 20,
    backgroundColor: "#fef2f2",
    borderRadius: 16,
    paddingVertical: 16,
    gap: 10,
    marginBottom: 24,
  },
  logoutText: { fontSize: 16, fontWeight: "700", color: "#ef4444" },
  footer: { alignItems: "center", paddingBottom: 10 },
  footerBrand: { fontSize: 16, fontWeight: "800", color: "#94a3b8" },
  footerVersion: { fontSize: 11, color: "#cbd5e1", marginTop: 4 },
});
