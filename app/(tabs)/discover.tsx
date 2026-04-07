import React, { useState, useEffect, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
  ScrollView,
  Alert,
  FlatList,
} from "react-native";
import { useFocusEffect } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  Menu,
  RefreshCw,
  BookmarkPlus,
  Quote as QuoteIcon,
  Sparkles,
} from "lucide-react-native";

export default function DiscoverScreen() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [savedInspirations, setSavedInspirations] = useState([]);

  // 1. Ambil Quote Acak dari API
  const fetchQuote = async () => {
    setLoading(true);
    try {
      const response = await fetch("https://dummyjson.com/quotes/random");
      const data = await response.json();
      setQuote(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // 2. Ambil Daftar Inspirasi yang sudah disimpan dari AsyncStorage
  const loadSavedInspirations = async () => {
    try {
      const storedData = await AsyncStorage.getItem("smart_notes");
      if (storedData) {
        const allNotes = JSON.parse(storedData);
        // Filter hanya yang kategori/tag nya "Inspiration"
        const inspirations = allNotes.filter(
          (note) => note.tag === "Inspiration",
        );
        setSavedInspirations(inspirations);
      }
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  // Update daftar bawah setiap kali halaman dibuka/fokus
  useFocusEffect(
    useCallback(() => {
      loadSavedInspirations();
    }, []),
  );

  // 3. Fungsi Simpan
  const saveToMyNotes = async () => {
    if (!quote) return;
    try {
      const today = new Date();
      const formattedDate = today.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });

      const newNote = {
        id: Date.now().toString(),
        title: `Inspirasi: ${quote.author}`,
        content: quote.quote,
        tag: "Inspiration", // Ini kunci biar muncul di daftar bawah
        date: formattedDate,
      };

      const existingNotes = await AsyncStorage.getItem("smart_notes");
      const notesArray = existingNotes ? JSON.parse(existingNotes) : [];

      // Cek apakah quote ini sudah pernah disimpan (biar tidak duplikat)
      const isExist = notesArray.find((n) => n.content === quote.quote);
      if (isExist) {
        Alert.alert("Info", "Inspirasi ini sudah ada di koleksimu.");
        return;
      }

      notesArray.unshift(newNote);
      await AsyncStorage.setItem("smart_notes", JSON.stringify(notesArray));

      Alert.alert("Berhasil", "Tersimpan ke Catatanku dan Koleksi Inspirasi.");
      loadSavedInspirations(); // Refresh daftar bawah
    } catch (error) {
      Alert.alert("Error", "Gagal menyimpan.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity>
          <Menu color="#1a1a1a" size={24} />
        </TouchableOpacity>
        <Text style={styles.logoText}>Discover</Text>
        <View style={styles.avatarPlaceholder} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* BAGIAN ATAS: QUOTE DARI API */}
        {loading ? (
          <View style={styles.loaderBox}>
            <ActivityIndicator size="small" color="#3b82f6" />
          </View>
        ) : (
          quote && (
            <View style={styles.mainCard}>
              <QuoteIcon
                color="rgba(255,255,255,0.2)"
                size={40}
                style={styles.quoteIcon}
              />
              <Text style={styles.quoteText}>{quote.quote}</Text>
              <Text style={styles.authorText}>— {quote.author}</Text>

              <View style={styles.actionRow}>
                <TouchableOpacity
                  style={styles.saveBtn}
                  onPress={saveToMyNotes}
                >
                  <BookmarkPlus color="#fff" size={18} />
                  <Text style={styles.saveBtnText}>Simpan ke Catatanku</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.refreshIconBtn}
                  onPress={fetchQuote}
                >
                  <RefreshCw color="#fff" size={18} />
                </TouchableOpacity>
              </View>
            </View>
          )
        )}

        {/* BAGIAN BAWAH: HASIL SAVE AN (Koleksi Inspirasi) */}
        <View style={styles.savedSection}>
          <View style={styles.sectionHeader}>
            <Sparkles size={18} color="#3b82f6" />
            <Text style={styles.sectionTitle}>Koleksi Inspirasiku</Text>
          </View>

          {savedInspirations.length === 0 ? (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>
                Belum ada inspirasi yang disimpan.
              </Text>
            </View>
          ) : (
            savedInspirations.map((item) => (
              <View key={item.id} style={styles.savedCard}>
                <Text style={styles.savedQuoteText} numberOfLines={3}>
                  "{item.content}"
                </Text>
                <Text style={styles.savedAuthorText}>
                  {item.title.replace("Inspirasi: ", "")}
                </Text>
                <Text style={styles.savedDateText}>{item.date}</Text>
              </View>
            ))
          )}
        </View>
      </ScrollView>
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
    backgroundColor: "#d1d5db",
  },
  scrollContent: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 120 },

  loaderBox: { height: 200, justifyContent: "center" },

  mainCard: {
    backgroundColor: "#1d4ed8",
    borderRadius: 24,
    padding: 25,
    elevation: 8,
    marginBottom: 30,
  },
  quoteIcon: { position: "absolute", top: 20, right: 20 },
  quoteText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "700",
    lineHeight: 28,
    marginBottom: 15,
  },
  authorText: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 14,
    fontWeight: "500",
  },

  actionRow: {
    marginTop: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  saveBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 12,
    gap: 8,
  },
  saveBtnText: { color: "#fff", fontWeight: "600", fontSize: 12 },
  refreshIconBtn: {
    backgroundColor: "rgba(255,255,255,0.2)",
    padding: 10,
    borderRadius: 12,
  },

  savedSection: { marginTop: 10 },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 15,
  },
  sectionTitle: { fontSize: 18, fontWeight: "800", color: "#1e293b" },

  emptyBox: {
    padding: 40,
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderStyle: "dashed",
  },
  emptyText: { color: "#94a3b8", fontSize: 13 },

  savedCard: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#f1f5f9",
  },
  savedQuoteText: {
    fontSize: 14,
    color: "#334155",
    fontStyle: "italic",
    lineHeight: 20,
    marginBottom: 10,
  },
  savedAuthorText: { fontSize: 13, fontWeight: "700", color: "#1e293b" },
  savedDateText: { fontSize: 11, color: "#94a3b8", marginTop: 4 },
});
