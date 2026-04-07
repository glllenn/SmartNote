import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  ArrowLeft,
  Calendar,
  PlusCircle,
  Bold,
  Italic,
  List,
  Image as ImageIcon,
  Mic,
  Sparkles,
} from "lucide-react-native";

export default function WriteNoteScreen() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tag, setTag] = useState("Personal"); // Default tag

  // Mendapatkan tanggal hari ini
  const today = new Date();
  const formattedDate = today.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const saveNote = async () => {
    if (!title.trim() || !content.trim()) return;

    try {
      const newNote = {
        id: Date.now().toString(),
        title,
        content,
        tag,
        date: formattedDate,
      };

      const existingNotes = await AsyncStorage.getItem("smart_notes");
      const notesArray = existingNotes ? JSON.parse(existingNotes) : [];

      notesArray.unshift(newNote); // Tambah ke paling atas

      await AsyncStorage.setItem("smart_notes", JSON.stringify(notesArray));
      router.back(); // Kembali ke home
    } catch (error) {
      console.error("Failed to save note", error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Navigation */}
      <View style={styles.topNav}>
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft color="#1a1a1a" size={24} />
        </TouchableOpacity>
        <Text style={styles.navTitle}>Tulis Catatan</Text>
        <TouchableOpacity onPress={saveNote}>
          <Text style={styles.saveBtn}>Simpan</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Badges Row */}
        <View style={styles.badgeRow}>
          <View style={styles.badge}>
            <Calendar size={14} color="#3b82f6" />
            <Text style={styles.badgeText}>{formattedDate}</Text>
          </View>
          <TouchableOpacity style={styles.badge}>
            <PlusCircle size={14} color="#3b82f6" />
            <Text style={styles.badgeText}>Tambah Tag</Text>
          </TouchableOpacity>
        </View>

        {/* Inputs */}
        <TextInput
          style={styles.titleInput}
          placeholder="Judul Catatan"
          placeholderTextColor="#cbd5e1"
          value={title}
          onChangeText={setTitle}
        />
        <View style={styles.divider} />
        <TextInput
          style={styles.contentInput}
          placeholder="Mulai mengetik ide kamu di sini..."
          placeholderTextColor="#cbd5e1"
          multiline
          value={content}
          onChangeText={setContent}
        />
      </ScrollView>

      {/* Toolbar Bawah */}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  topNav: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 50,
  },
  navTitle: { fontSize: 18, fontWeight: "700", color: "#1a1a1a" },
  saveBtn: { fontSize: 16, fontWeight: "700", color: "#3b82f6" },
  scrollContent: { paddingHorizontal: 25, paddingTop: 10 },
  badgeRow: { flexDirection: "row", gap: 10, marginBottom: 30 },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f1f5f9",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  badgeText: { fontSize: 12, color: "#475569", fontWeight: "500" },
  titleInput: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1e293b",
    marginBottom: 5,
  },
  divider: {
    width: 40,
    height: 4,
    backgroundColor: "#3b82f6",
    borderRadius: 2,
    marginBottom: 20,
  },
  contentInput: {
    fontSize: 16,
    color: "#475569",
    lineHeight: 24,
    textAlignVertical: "top",
    minHeight: 300,
  },
});
