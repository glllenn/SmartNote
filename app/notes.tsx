import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter, useLocalSearchParams } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  ArrowLeft,
  Calendar,
  Bold,
  Italic,
  List,
  Image as ImageIcon,
  Mic,
  Sparkles,
  ChevronDown,
} from "lucide-react-native";

const TAGS = ["Personal", "Strategy", "Project", "Meeting", "Insight"];

export default function WriteNoteScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    noteId?: string;
    initTitle?: string;
    initContent?: string;
    initTag?: string;
  }>();

  const isEdit = !!params.noteId;

  const [title, setTitle] = useState(params.initTitle || "");
  const [content, setContent] = useState(params.initContent || "");
  const [tag, setTag] = useState(params.initTag || "Personal");
  const [showTagPicker, setShowTagPicker] = useState(false);

  const today = new Date().toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const saveNote = async () => {
    if (!title.trim() && !content.trim()) {
      Alert.alert("Oops", "Judul atau isi catatan tidak boleh kosong.");
      return;
    }

    try {
      const existingRaw = await AsyncStorage.getItem("smart_notes");
      let notesArray: any[] = existingRaw ? JSON.parse(existingRaw) : [];

      if (isEdit) {
        // UPDATE note yang sudah ada
        notesArray = notesArray.map((n: any) =>
          n.id === params.noteId
            ? { ...n, title, content, tag }
            : n
        );
      } else {
        // CREATE note baru
        const newNote = {
          id: Date.now().toString(),
          title: title || "Catatan Tanpa Judul",
          content,
          tag,
          date: today,
        };
        notesArray.unshift(newNote);
      }

      await AsyncStorage.setItem("smart_notes", JSON.stringify(notesArray));
      router.back();
    } catch (e) {
      console.error("Failed to save note", e);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        {/* Top Nav */}
        <View style={styles.topNav}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <ArrowLeft color="#1a1a1a" size={24} />
          </TouchableOpacity>
          <Text style={styles.navTitle}>
            {isEdit ? "Edit Catatan" : "Tulis Catatan"}
          </Text>
          <TouchableOpacity onPress={saveNote}>
            <Text style={styles.saveBtn}>Simpan</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* Badges Row */}
          <View style={styles.badgeRow}>
            <View style={styles.badge}>
              <Calendar size={14} color="#3b82f6" />
              <Text style={styles.badgeText}>{today}</Text>
            </View>

            {/* Tag Picker */}
            <TouchableOpacity
              style={styles.badge}
              onPress={() => setShowTagPicker(!showTagPicker)}
            >
              <Text style={[styles.badgeText, { color: "#3b82f6", fontWeight: "700" }]}>
                {tag}
              </Text>
              <ChevronDown size={14} color="#3b82f6" />
            </TouchableOpacity>
          </View>

          {/* Tag Dropdown */}
          {showTagPicker && (
            <View style={styles.tagDropdown}>
              {TAGS.map((t) => (
                <TouchableOpacity
                  key={t}
                  style={[styles.tagOption, t === tag && styles.tagOptionActive]}
                  onPress={() => { setTag(t); setShowTagPicker(false); }}
                >
                  <Text style={[styles.tagOptionText, t === tag && styles.tagOptionTextActive]}>
                    {t}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* Title Input */}
          <TextInput
            style={styles.titleInput}
            placeholder="Judul Catatan"
            placeholderTextColor="#cbd5e1"
            value={title}
            onChangeText={setTitle}
            multiline
          />
          <View style={styles.divider} />

          {/* Content Input */}
          <TextInput
            style={styles.contentInput}
            placeholder="Mulai mengetik ide kamu di sini..."
            placeholderTextColor="#cbd5e1"
            multiline
            value={content}
            onChangeText={setContent}
            textAlignVertical="top"
          />
        </ScrollView>

      </KeyboardAvoidingView>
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
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
  },
  backBtn: { padding: 4 },
  navTitle: { fontSize: 17, fontWeight: "700", color: "#1a1a1a" },
  saveBtn: { fontSize: 16, fontWeight: "700", color: "#3b82f6" },
  scrollContent: { paddingHorizontal: 24, paddingTop: 20, paddingBottom: 40 },
  badgeRow: { flexDirection: "row", gap: 10, marginBottom: 24 },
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
  tagDropdown: {
    backgroundColor: "#fff",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    marginBottom: 16,
    overflow: "hidden",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
  },
  tagOption: { paddingHorizontal: 18, paddingVertical: 12 },
  tagOptionActive: { backgroundColor: "#eff6ff" },
  tagOptionText: { fontSize: 14, color: "#475569", fontWeight: "500" },
  tagOptionTextActive: { color: "#3b82f6", fontWeight: "700" },
  titleInput: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1e293b",
    marginBottom: 8,
    padding: 0,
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
    minHeight: 300,
    padding: 0,
  },
  toolbar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: "#f1f5f9",
    backgroundColor: "#fff",
    gap: 4,
  },
  toolBtn: {
    width: 38,
    height: 38,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  aiBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#3b82f6",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  aiBtnText: { color: "#fff", fontSize: 11, fontWeight: "800", letterSpacing: 0.5 },
});
