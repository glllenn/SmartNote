import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect, useNavigation, useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Menu, Star } from "lucide-react-native";
import { DrawerActions } from "@react-navigation/native";

export default function FavoritesScreen() {
  const navigation = useNavigation();
  const router = useRouter();
  const [favorites, setFavorites] = useState<any[]>([]);

  useFocusEffect(
    useCallback(() => {
      loadFavorites();
    }, [])
  );

  const loadFavorites = async () => {
    try {
      const raw = await AsyncStorage.getItem("smartnote_favorites");
      if (raw) setFavorites(JSON.parse(raw));
      else setFavorites([]);
    } catch {}
  };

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

      {favorites.length === 0 ? (
        <View style={styles.emptyContainer}>
          {/* Floating star card */}
          <View style={styles.iconWrapper}>
            <Star size={32} color="#3b82f6" fill="#3b82f6" />
          </View>

          <Text style={styles.emptyTitle}>Belum ada Favorit</Text>
          <Text style={styles.emptySubtitle}>
            Catatan yang Anda tandai sebagai{"\n"}favorit akan muncul di sini.
          </Text>

          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => router.replace("/drawer")}
          >
            <Text style={styles.actionBtnText}>Mulai Menandai</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <View style={styles.noteCard}>
              <Text style={styles.noteTitle}>{item.title}</Text>
              <Text style={styles.notePreview} numberOfLines={2}>{item.content}</Text>
              <Text style={styles.noteDate}>{item.date}</Text>
            </View>
          )}
        />
      )}
    </SafeAreaView>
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
  },
  headerTitle: { fontSize: 17, fontWeight: "700", color: "#1a1a1a" },
  avatar: {
    width: 34, height: 34, borderRadius: 17,
    backgroundColor: "#334155", justifyContent: "center", alignItems: "center",
  },
  avatarText: { color: "#fff", fontWeight: "700", fontSize: 13 },
  emptyContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
    paddingBottom: 60,
  },
  iconWrapper: {
    width: 90,
    height: 90,
    borderRadius: 24,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 40,
    shadowColor: "#3b82f6",
    shadowOpacity: 0.12,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  emptyTitle: { fontSize: 28, fontWeight: "800", color: "#1a1a1a", textAlign: "center", marginBottom: 14 },
  emptySubtitle: { fontSize: 14, color: "#64748b", textAlign: "center", lineHeight: 22, marginBottom: 36 },
  actionBtn: {
    backgroundColor: "#3b82f6",
    paddingHorizontal: 40,
    paddingVertical: 16,
    borderRadius: 30,
    shadowColor: "#3b82f6",
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  actionBtnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  list: { padding: 20, paddingBottom: 100 },
  noteCard: {
    backgroundColor: "#fff", borderRadius: 16, padding: 18,
    marginBottom: 12, elevation: 2,
  },
  noteTitle: { fontSize: 16, fontWeight: "700", color: "#1a1a1a", marginBottom: 6 },
  notePreview: { fontSize: 13, color: "#64748b", lineHeight: 20, marginBottom: 8 },
  noteDate: { fontSize: 11, color: "#94a3b8" },
});
