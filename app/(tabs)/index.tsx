import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { useFocusEffect, useNavigation, useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Menu, Search, Plus, FileText, Compass } from "lucide-react-native";

export default function HomeScreen() {
  const [notes, setNotes] = useState([]);
  const router = useRouter();
  const navigation = useNavigation();

  // Fungsi untuk mengambil data dari AsyncStorage setiap kali halaman di-focus
  const loadNotes = async () => {
    try {
      const storedData = await AsyncStorage.getItem("smart_notes");
      if (storedData) {
        setNotes(JSON.parse(storedData));
      }
    } catch (error) {
      console.error("Failed to load notes", error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadNotes();
    }, []),
  );

  const renderItem = ({ item }: { item: { id: string; tag: string; date: string; title: string; content: string } }) => (
    <View style={styles.noteCard}>
      <View style={styles.cardHeader}>
        <View style={styles.tagBadge}>
          <Text style={styles.tagText}>{item.tag.toUpperCase()}</Text>
        </View>
        <Text style={styles.dateText}>{item.date}</Text>
      </View>
      <Text style={styles.noteTitle}>{item.title}</Text>
      <Text style={styles.noteDescription} numberOfLines={2}>
        {item.content}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.push("/(drawer)")}>
          <Menu color="#1a1a1a" size={24} />
        </TouchableOpacity>
        <Text style={styles.logoText}>SmartNote</Text>
        <View style={styles.avatarPlaceholder} />
      </View>

      <View style={styles.content}>
        <Text style={styles.mainTitle}>Catatanku</Text>
        <Text style={styles.subTitle}>
          You have {notes.length} active thoughts today.
        </Text>

        {notes.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              No notes available. Tap + to create one.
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
      </View>

      {/* Floating Action Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push("/notes")}
      >
        <Plus color="#fff" size={30} />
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
    paddingVertical: 35,
  },
  logoText: { fontSize: 20, fontWeight: "800", color: "#1a1a1a" },
  avatarPlaceholder: {
    width: 35,
    height: 35,
    borderRadius: 17.5,
    backgroundColor: "#333",
  },
  content: { flex: 1, paddingHorizontal: 20 },
  mainTitle: {
    fontSize: 34,
    fontWeight: "800",
    color: "#1a1a1a",
    marginTop: 10,
  },
  subTitle: { fontSize: 14, color: "#7d7d7d", marginBottom: 25 },
  listContent: { paddingBottom: 100 },
  noteCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  tagBadge: {
    backgroundColor: "#eef2ff",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
  },
  tagText: { color: "#4f46e5", fontSize: 10, fontWeight: "700" },
  dateText: { color: "#9ca3af", fontSize: 12 },
  noteTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 8,
  },
  noteDescription: { fontSize: 14, color: "#4b5563", lineHeight: 20 },
  emptyContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  emptyText: { color: "#9ca3af" },
  fab: {
    position: "absolute",
    right: 25,
    bottom: 100, // Di atas Bottom Tab
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#3b82f6",
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    shadowColor: "#3b82f6",
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
});
