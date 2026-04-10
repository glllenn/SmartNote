import React from "react";
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useRouter } from "expo-router";
import { Menu, Trash2, Repeat2, ShieldCheck, History } from "lucide-react-native";
import { DrawerActions } from "@react-navigation/native";

export default function TrashScreen() {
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
        {/* Icon */}
        <View style={styles.iconWrapper}>
          <Trash2 size={40} color="#94a3b8" />
        </View>

        {/* Empty state */}
        <Text style={styles.emptyTitle}>Sampah{"\n"}Kosong</Text>
        <Text style={styles.emptySubtitle}>
          Catatan yang dihapus akan tetap{"\n"}berada di sini selama{" "}
          <Text style={styles.highlight}>30 hari</Text> sebelum{"\n"}dihapus permanen.
        </Text>

        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => router.replace("/drawer")}
        >
          <Text style={styles.backBtnText}>Kembali ke Catatan</Text>
        </TouchableOpacity>

        {/* Info items */}
        <View style={styles.infoList}>
          <InfoItem
            icon={<Repeat2 size={22} color="#94a3b8" />}
            label="AUTOMASI"
            desc="Pembersihan berkala otomatis dilakukan setiap bulan."
          />
          <InfoItem
            icon={<ShieldCheck size={22} color="#94a3b8" />}
            label="PRIVASI"
            desc="Data Anda tetap terenkripsi bahkan saat berada di sampah."
          />
          <InfoItem
            icon={<History size={22} color="#94a3b8" />}
            label="PEMULIHAN"
            desc="Satu klik untuk mengembalikan catatan ke folder utama."
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function InfoItem({ icon, label, desc }: any) {
  return (
    <View style={styles.infoItem}>
      {icon}
      <Text style={styles.infoLabel}>{label}</Text>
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
  scroll: { alignItems: "center", paddingHorizontal: 28, paddingBottom: 60 },
  iconWrapper: {
    width: 100, height: 100, borderRadius: 50,
    backgroundColor: "#fff", justifyContent: "center", alignItems: "center",
    marginTop: 20, marginBottom: 28,
    shadowColor: "#000", shadowOpacity: 0.06, shadowRadius: 12, elevation: 3,
  },
  emptyTitle: {
    fontSize: 42, fontWeight: "800", color: "#1a1a1a",
    textAlign: "center", lineHeight: 48, marginBottom: 18,
  },
  emptySubtitle: { fontSize: 14, color: "#64748b", textAlign: "center", lineHeight: 22, marginBottom: 28 },
  highlight: { color: "#3b82f6", fontWeight: "700" },
  backBtn: {
    backgroundColor: "#f1f5f9", borderRadius: 30,
    paddingHorizontal: 32, paddingVertical: 14, marginBottom: 40,
  },
  backBtnText: { fontSize: 15, fontWeight: "700", color: "#1e293b" },
  infoList: { width: "100%", gap: 32 },
  infoItem: { gap: 6 },
  infoLabel: { fontSize: 10, fontWeight: "800", color: "#94a3b8", letterSpacing: 1.5 },
  infoDesc: { fontSize: 13, color: "#64748b", lineHeight: 19 },
});
