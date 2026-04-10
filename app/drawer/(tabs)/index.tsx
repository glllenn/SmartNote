import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect, useRouter, useNavigation } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Menu, Plus } from "lucide-react-native";
import { DrawerActions } from "@react-navigation/native";

const TAG_COLORS: Record<string, { bg: string; text: string }> = {
  STRATEGY:  { bg: "#DBEAFE", text: "#1D4ED8" },
  PROJECT:   { bg: "#D1FAE5", text: "#065F46" },
  PERSONAL:  { bg: "#FEE2E2", text: "#991B1B" },
  MEETING:   { bg: "#FEF3C7", text: "#92400E" },
  INSIGHT:   { bg: "#EDE9FE", text: "#5B21B6" },
  INSPIRATION:{ bg: "#E0F2FE", text: "#0369A1" },
};

export default function HomeScreen() {
  const [notes, setNotes] = useState<any[]>([]);
  const router = useRouter();
  const navigation = useNavigation();

  const loadNotes = async () => {
    try {
      const storedData = await AsyncStorage.getItem("smart_notes");
      if (storedData) {
        const allData = JSON.parse(storedData);
        const userNotes = allData.filter((n: any) => n.tag !== "Inspiration");
        setNotes(userNotes);
      } else {
        setNotes([]);
      }
    } catch (e) {
      console.error("Failed to load notes", e);
    }
  };

  useFocusEffect(useCallback(() => { loadNotes(); }, []));

  const renderItem = ({ item }: { item: any }) => {
    const tagKey = (item.tag || "PERSONAL").toUpperCase();
    const color = TAG_COLORS[tagKey] || { bg: "#F3F4F6", text: "#374151" };

    return (
      <TouchableOpacity
        style={styles.noteCard}
        onPress={() =>
          router.push({
            pathname: "/notes",
            params: {
              noteId: item.id,
              initTitle: item.title,
              initContent: item.content,
              initTag: item.tag,
            },
          })
        }
      >
        <View style={styles.cardHeader}>
          <View style={[styles.tagBadge, { backgroundColor: color.bg }]}>
            <Text style={[styles.tagText, { color: color.text }]}>
              {tagKey}
            </Text>
          </View>
          <Text style={styles.dateText}>{item.date}</Text>
        </View>
        <Text style={styles.noteTitle}>{item.title}</Text>
        <Text style={styles.noteDescription} numberOfLines={2}>
          {item.content}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
          <Menu color="#1a1a1a" size={24} />
        </TouchableOpacity>
        <Text style={styles.logoText}>SmartNote</Text>
        <View style={styles.avatarPlaceholder} />
      </View>

      {/* Title */}
      <View style={styles.titleSection}>
        <Text style={styles.mainTitle}>Catatanku</Text>
        <Text style={styles.subTitle}>
          You have {notes.length} active thoughts today.
        </Text>
      </View>

      {/* List */}
      {notes.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            Belum ada catatan. Tap + untuk membuat.
          </Text>
        </View>
      ) : (
        <FlatList
          data={notes}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* FAB — di atas navbar, bukan di belakang */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push("/notes")}
      >
        <Plus color="#fff" size={28} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  logoText: { fontSize: 20, fontWeight: "800", color: "#1a1a1a" },
  avatarPlaceholder: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#333",
  },
  titleSection: { paddingHorizontal: 20, paddingBottom: 10 },
  mainTitle: { fontSize: 34, fontWeight: "800", color: "#1a1a1a", marginTop: 4 },
  subTitle: { fontSize: 14, color: "#7d7d7d", marginTop: 4 },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 10,
    // Padding bawah = tinggi navbar (84px floating) + FAB (60px) + jarak
    paddingBottom: 160,
  },
  noteCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    marginBottom: 14,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  tagBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  tagText: { fontSize: 10, fontWeight: "700", letterSpacing: 0.5 },
  dateText: { color: "#9ca3af", fontSize: 12 },
  noteTitle: { fontSize: 18, fontWeight: "700", color: "#1a1a1a", marginBottom: 6 },
  noteDescription: { fontSize: 14, color: "#4b5563", lineHeight: 20 },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: 100,
  },
  emptyText: { color: "#9ca3af", fontSize: 14 },
  fab: {
    position: "absolute",
    right: 24,
    // Navbar floating height ~84px + 16px gap
    bottom: 100,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "#3b82f6",
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
    shadowColor: "#3b82f6",
    shadowOpacity: 0.4,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
});
