import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useRouter } from "expo-router";
import { Menu, Archive, PlusCircle, Brush, History, Search } from "lucide-react-native";
import { DrawerActions } from "@react-navigation/native";

export default function ArchiveScreen() {
  const navigation = useNavigation();
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
          <Menu size={22} color="#1a1a1a" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>The Digital Atelier</Text>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>A</Text>
        </View>
      </View>

      <View style={styles.content}>
        {/* Label */}
        <Text style={styles.workspaceLabel}>WORKSPACE</Text>
        <Text style={styles.pageTitle}>Archive.</Text>
        <View style={styles.titleUnderline} />

        {/* Icon box */}
        <View style={styles.iconBox}>
          <View style={styles.plusBadge}>
            <Text style={styles.plusText}>✦</Text>
          </View>
          <Archive size={36} color="#3b82f6" />
        </View>

        <Text style={styles.emptyTitle}>Arsip Kosong</Text>
        <Text style={styles.emptySubtitle}>
          Pindahkan catatan yang jarang{"\n"}digunakan ke sini untuk menjaga{"\n"}
          ruang kerja Anda tetap rapi dan terfokus.
        </Text>

        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => router.replace("/drawer")}
        >
          <PlusCircle size={18} color="#fff" style={{ marginRight: 8 }} />
          <Text style={styles.actionBtnText}>Mulai Mengarsipkan</Text>
        </TouchableOpacity>
      </View>

      {/* Info cards */}
      <View style={styles.infoSection}>
        <InfoCard icon={<Brush size={20} color="#3b82f6" />} title="Minimalist Focus" desc="Menyembunyikan kebisingan visual membantu Anda berkonsentrasi pada apa yang penting saat ini." />
        <InfoCard icon={<History size={20} color="#3b82f6" />} title="Keamanan Data" desc="Catatan yang diarsipkan tidak akan pernah dihapus secara otomatis. Mereka aman bersama kami." />
        <InfoCard icon={<Search size={20} color="#3b82f6" />} title="Pencarian Global" desc="Gunakan fitur cari untuk menemukan catatan dalam arsip secara instan kapan pun Anda membutuhkannya." />
      </View>

      <Text style={styles.footer}>© 2024 The Digital Atelier. All rights reserved.</Text>
    </SafeAreaView>
  );
}

function InfoCard({ icon, title, desc }: any) {
  return (
    <View style={styles.infoCard}>
      {icon}
      <Text style={styles.infoTitle}>{title}</Text>
      <Text style={styles.infoDesc}>{desc}</Text>
    </View>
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
  content: { alignItems: "center", paddingTop: 10, paddingHorizontal: 24 },
  workspaceLabel: {
    fontSize: 10, fontWeight: "700", color: "#3b82f6",
    letterSpacing: 2, alignSelf: "flex-start", marginBottom: 4,
  },
  pageTitle: { fontSize: 40, fontWeight: "800", color: "#1a1a1a", alignSelf: "flex-start" },
  titleUnderline: {
    width: 50, height: 3, backgroundColor: "#3b82f6",
    borderRadius: 2, alignSelf: "flex-start", marginBottom: 28,
  },
  iconBox: {
    width: 90, height: 90, borderRadius: 22, backgroundColor: "#fff",
    justifyContent: "center", alignItems: "center", marginBottom: 20,
    position: "relative",
    shadowColor: "#000", shadowOpacity: 0.08, shadowRadius: 12, elevation: 4,
  },
  plusBadge: {
    position: "absolute", top: -8, right: -8,
    width: 24, height: 24, borderRadius: 12, backgroundColor: "#3b82f6",
    justifyContent: "center", alignItems: "center",
  },
  plusText: { color: "#fff", fontSize: 10 },
  emptyTitle: { fontSize: 22, fontWeight: "800", color: "#1a1a1a", marginBottom: 12 },
  emptySubtitle: { fontSize: 14, color: "#64748b", textAlign: "center", lineHeight: 22, marginBottom: 24 },
  actionBtn: {
    flexDirection: "row", alignItems: "center",
    backgroundColor: "#3b82f6", paddingHorizontal: 28, paddingVertical: 14,
    borderRadius: 30, marginBottom: 32,
  },
  actionBtnText: { color: "#fff", fontSize: 15, fontWeight: "700" },
  infoSection: { paddingHorizontal: 20, gap: 12 },
  infoCard: {
    backgroundColor: "#fff", borderRadius: 16, padding: 18,
    elevation: 1, shadowColor: "#000", shadowOpacity: 0.04, shadowRadius: 6,
  },
  infoTitle: { fontSize: 15, fontWeight: "700", color: "#1a1a1a", marginTop: 10, marginBottom: 6 },
  infoDesc: { fontSize: 13, color: "#64748b", lineHeight: 19 },
  footer: { textAlign: "center", fontSize: 11, color: "#94a3b8", marginTop: 24, marginBottom: 12 },
});
