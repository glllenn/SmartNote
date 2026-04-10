import React from "react";
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView, Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useRouter } from "expo-router";
import {
  Menu, User, ShieldCheck, Palette, Globe, Info, ChevronRight,
} from "lucide-react-native";
import { DrawerActions } from "@react-navigation/native";

export default function SettingsScreen() {
  const navigation = useNavigation();
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
          <Menu size={22} color="#3b82f6" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>The Digital Atelier</Text>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>A</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Page heading */}
        <View style={styles.headingSection}>
          <Text style={styles.headingLabel}>PERSONALIZE WORKSPACE</Text>
          <Text style={styles.pageTitle}>Settings</Text>
          <Text style={styles.pageSubtitle}>
            Refine your creative environment. Manage your identity, visual preferences,
            and localized experience within the digital atelier.
          </Text>
        </View>

        {/* Akun section */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <User size={22} color="#3b82f6" />
            <View style={{ marginLeft: 12 }}>
              <Text style={styles.cardTitle}>Akun</Text>
              <Text style={styles.cardSubtitle}>Manage your profile and subscription status</Text>
            </View>
          </View>
          <SettingsRow
            icon={<User size={16} color="#64748b" />}
            label="Informasi Profil"
            onPress={() => router.push("/drawer/screens/edit-profile")}
          />
          <SettingsRow
            icon={<ShieldCheck size={16} color="#64748b" />}
            label="Keamanan"
            onPress={() => {}}
          />
        </View>

        {/* Tampilan section */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Palette size={22} color="#3b82f6" />
            <View style={{ marginLeft: 12 }}>
              <Text style={styles.cardTitle}>Tampilan</Text>
              <Text style={styles.cardSubtitle}>Customize themes and typography</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.themeBtn}>
            <Text style={styles.themeBtnText}>Buka Galeri Tema →</Text>
          </TouchableOpacity>
          {/* Theme preview image */}
          <View style={styles.themePreview}>
            <View style={styles.themeBar} />
          </View>
        </View>

        {/* Bahasa */}
        <View style={styles.langCard}>
          <View style={styles.langLeft}>
            <View style={styles.langIcon}>
              <Globe size={20} color="#3b82f6" />
            </View>
            <View>
              <Text style={styles.langTitle}>Bahasa</Text>
              <Text style={styles.langSubtitle}>Indonesia (ID)</Text>
            </View>
          </View>
          <TouchableOpacity>
            <Text style={styles.langUbah}>Ubah</Text>
          </TouchableOpacity>
        </View>

        {/* Tentang Aplikasi */}
        <TouchableOpacity style={styles.aboutCard}>
          <View style={styles.aboutLeft}>
            <View style={styles.langIcon}>
              <Info size={20} color="#64748b" />
            </View>
            <View>
              <Text style={styles.langTitle}>Tentang Aplikasi</Text>
              <Text style={styles.langSubtitle}>v2.4.0 • Enterprise Edition</Text>
            </View>
          </View>
          <ChevronRight size={18} color="#94a3b8" />
        </TouchableOpacity>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerBrand}>SmartNote</Text>
          <Text style={styles.footerTagline}>DESIGNED FOR DIGITAL CRAFTSMEN</Text>
          <View style={styles.footerLinks}>
            <Text style={styles.footerLink}>Privacy</Text>
            <Text style={styles.footerDot}>·</Text>
            <Text style={styles.footerLink}>Terms</Text>
            <Text style={styles.footerDot}>·</Text>
            <Text style={styles.footerLink}>Support</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function SettingsRow({ icon, label, onPress }: any) {
  return (
    <TouchableOpacity style={styles.row} onPress={onPress}>
      <View style={styles.rowLeft}>
        {icon}
        <Text style={styles.rowLabel}>{label}</Text>
      </View>
      <ChevronRight size={16} color="#94a3b8" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f0f4f8" },
  header: {
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    paddingHorizontal: 20, paddingVertical: 14,
  },
  headerTitle: { fontSize: 17, fontWeight: "700", color: "#1a1a1a" },
  avatar: {
    width: 34, height: 34, borderRadius: 17,
    backgroundColor: "#334155", justifyContent: "center", alignItems: "center",
  },
  avatarText: { color: "#fff", fontWeight: "700", fontSize: 13 },
  scroll: { paddingHorizontal: 20, paddingBottom: 60 },
  headingSection: { paddingVertical: 20 },
  headingLabel: { fontSize: 10, fontWeight: "700", color: "#3b82f6", letterSpacing: 2, marginBottom: 8 },
  pageTitle: { fontSize: 40, fontWeight: "800", color: "#1a1a1a", marginBottom: 12 },
  pageSubtitle: { fontSize: 14, color: "#64748b", lineHeight: 22 },
  card: {
    backgroundColor: "#fff", borderRadius: 20, padding: 20,
    marginBottom: 16, elevation: 2,
    shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 8,
  },
  cardHeader: { flexDirection: "row", alignItems: "flex-start", marginBottom: 16 },
  cardTitle: { fontSize: 18, fontWeight: "700", color: "#1a1a1a" },
  cardSubtitle: { fontSize: 12, color: "#94a3b8", marginTop: 2 },
  row: {
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    backgroundColor: "#f8fafc", borderRadius: 12, padding: 14, marginBottom: 8,
  },
  rowLeft: { flexDirection: "row", alignItems: "center", gap: 10 },
  rowLabel: { fontSize: 14, fontWeight: "600", color: "#1e293b" },
  themeBtn: {
    backgroundColor: "#3b82f6", borderRadius: 20,
    paddingVertical: 12, alignItems: "center", marginBottom: 12,
  },
  themeBtnText: { color: "#fff", fontWeight: "700", fontSize: 14 },
  themePreview: {
    height: 80, backgroundColor: "#334155", borderRadius: 12,
    justifyContent: "flex-end", padding: 12,
  },
  themeBar: { height: 14, width: "40%", backgroundColor: "#fff", borderRadius: 6, opacity: 0.7 },
  langCard: {
    backgroundColor: "#fff", borderRadius: 16, padding: 16,
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    marginBottom: 12, elevation: 1,
  },
  langLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  langIcon: {
    width: 40, height: 40, borderRadius: 20,
    backgroundColor: "#eff6ff", justifyContent: "center", alignItems: "center",
  },
  langTitle: { fontSize: 15, fontWeight: "700", color: "#1a1a1a" },
  langSubtitle: { fontSize: 12, color: "#94a3b8", marginTop: 2 },
  langUbah: { fontSize: 14, fontWeight: "700", color: "#3b82f6" },
  aboutCard: {
    backgroundColor: "#fff", borderRadius: 16, padding: 16,
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    marginBottom: 28, elevation: 1,
  },
  aboutLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  footer: { alignItems: "center", gap: 4 },
  footerBrand: { fontSize: 16, fontWeight: "800", color: "#94a3b8" },
  footerTagline: { fontSize: 10, color: "#cbd5e1", letterSpacing: 1 },
  footerLinks: { flexDirection: "row", gap: 8, marginTop: 4 },
  footerLink: { fontSize: 12, color: "#94a3b8" },
  footerDot: { fontSize: 12, color: "#cbd5e1" },
});
