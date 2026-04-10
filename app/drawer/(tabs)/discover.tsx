import React, { useState, useEffect, useCallback } from "react";
import {
  View, Text, StyleSheet, TouchableOpacity,
  ActivityIndicator, ScrollView, Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect, useNavigation } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  Menu, RefreshCw, BookmarkPlus, Star,
  Quote as QuoteIcon, Sparkles,
} from "lucide-react-native";
import { DrawerActions } from "@react-navigation/native";

export default function DiscoverScreen() {
  const [quote, setQuote] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [savedInspirations, setSavedInspirations] = useState<any[]>([]);
  const navigation = useNavigation();

  const fetchQuote = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://dummyjson.com/quotes/random");
      const data = await res.json();
      setQuote(data);
    } catch {
      Alert.alert("Gagal", "Tidak bisa memuat quote.");
    } finally {
      setLoading(false);
    }
  };

  const loadSavedInspirations = async () => {
    try {
      const raw = await AsyncStorage.getItem("smart_notes");
      if (raw) {
        const all = JSON.parse(raw);
        setSavedInspirations(all.filter((n: any) => n.tag === "Inspiration"));
      } else {
        setSavedInspirations([]);
      }
    } catch {}
  };

  useEffect(() => { fetchQuote(); }, []);
  useFocusEffect(useCallback(() => { loadSavedInspirations(); }, []));

  // Simpan ke smart_notes (muncul di All Notes)
  const saveToMyNotes = async () => {
    if (!quote) return;
    try {
      const today = new Date().toLocaleDateString("id-ID", {
        day: "numeric", month: "long", year: "numeric",
      });
      const newNote = {
        id: Date.now().toString(),
        title: `Inspirasi: ${quote.author}`,
        content: quote.quote,
        tag: "Inspiration",
        date: today,
      };
      const raw = await AsyncStorage.getItem("smart_notes");
      const arr = raw ? JSON.parse(raw) : [];
      if (arr.find((n: any) => n.content === quote.quote)) {
        Alert.alert("Info", "Inspirasi ini sudah ada di koleksimu.");
        return;
      }
      arr.unshift(newNote);
      await AsyncStorage.setItem("smart_notes", JSON.stringify(arr));
      Alert.alert("Berhasil! \u{1F4D2}", "Tersimpan ke Koleksi Inspirasi.");
      loadSavedInspirations();
    } catch {
      Alert.alert("Error", "Gagal menyimpan.");
    }
  };

  // Simpan ke Favorites
  const saveToFavorites = async () => {
    if (!quote) return;
    try {
      const today = new Date().toLocaleDateString("id-ID", {
        day: "numeric", month: "long", year: "numeric",
      });
      const favNote = {
        id: "fav_" + Date.now().toString(),
        title: `Favorit: ${quote.author}`,
        content: quote.quote,
        tag: "Favorite",
        date: today,
      };
      const raw = await AsyncStorage.getItem("smartnote_favorites");
      const arr = raw ? JSON.parse(raw) : [];
      if (arr.find((n: any) => n.content === quote.quote)) {
        Alert.alert("Info", "Quote ini sudah ada di Favorites.");
        return;
      }
      arr.unshift(favNote);
      await AsyncStorage.setItem("smartnote_favorites", JSON.stringify(arr));
      Alert.alert("Ditambahkan ke Favorites! \u2605", "Buka menu Favorites untuk melihatnya.");
    } catch {
      Alert.alert("Error", "Gagal menyimpan ke Favorites.");
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.dispatch(DrawerActions.openDrawer())}>
          <Menu color="#1a1a1a" size={24} />
        </TouchableOpacity>
        <Text style={styles.logoText}>Discover</Text>
        <View style={styles.avatarPlaceholder} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {loading ? (
          <View style={styles.loaderBox}>
            <ActivityIndicator size="large" color="#3b82f6" />
          </View>
        ) : (
          quote && (
            <View style={styles.mainCard}>
              <QuoteIcon color="rgba(255,255,255,0.2)" size={40} style={styles.quoteIcon} />
              <Text style={styles.quoteText}>{quote.quote}</Text>
              <Text style={styles.authorText}>— {quote.author}</Text>

              <View style={styles.actionRow}>
                {/* Simpan ke Catatanku */}
                <TouchableOpacity style={styles.saveBtn} onPress={saveToMyNotes}>
                  <BookmarkPlus color="#fff" size={16} />
                  <Text style={styles.saveBtnText}>Simpan ke Catatan</Text>
                </TouchableOpacity>

                {/* Simpan ke Favorites */}
                <TouchableOpacity style={styles.favBtn} onPress={saveToFavorites}>
                  <Star color="#fbbf24" size={16} fill="#fbbf24" />
                </TouchableOpacity>

                {/* Refresh */}
                <TouchableOpacity style={styles.refreshIconBtn} onPress={fetchQuote}>
                  <RefreshCw color="#fff" size={16} />
                </TouchableOpacity>
              </View>
            </View>
          )
        )}

        {/* Koleksi Inspirasi */}
        <View style={styles.savedSection}>
          <View style={styles.sectionHeader}>
            <Sparkles size={18} color="#3b82f6" />
            <Text style={styles.sectionTitle}>Koleksi Inspirasiku</Text>
          </View>

          {savedInspirations.length === 0 ? (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>Belum ada inspirasi yang disimpan.</Text>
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
    flexDirection: "row", justifyContent: "space-between", alignItems: "center",
    paddingHorizontal: 20, paddingVertical: 14,
  },
  logoText: { fontSize: 20, fontWeight: "800", color: "#1a1a1a" },
  avatarPlaceholder: { width: 36, height: 36, borderRadius: 18, backgroundColor: "#d1d5db" },
  scrollContent: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 160 },
  loaderBox: { height: 200, justifyContent: "center", alignItems: "center" },
  mainCard: {
    backgroundColor: "#1d4ed8", borderRadius: 24,
    padding: 25, elevation: 8, marginBottom: 30,
  },
  quoteIcon: { position: "absolute", top: 20, right: 20 },
  quoteText: { color: "#fff", fontSize: 20, fontWeight: "700", lineHeight: 28, marginBottom: 15 },
  authorText: { color: "rgba(255,255,255,0.7)", fontSize: 14, fontWeight: "500" },
  actionRow: {
    marginTop: 20, flexDirection: "row",
    alignItems: "center", gap: 8,
  },
  saveBtn: {
    flex: 1, flexDirection: "row", alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 14, paddingVertical: 10, borderRadius: 12, gap: 6,
  },
  saveBtnText: { color: "#fff", fontWeight: "600", fontSize: 12 },
  favBtn: {
    backgroundColor: "rgba(255,255,255,0.2)",
    padding: 10, borderRadius: 12,
  },
  refreshIconBtn: {
    backgroundColor: "rgba(255,255,255,0.2)",
    padding: 10, borderRadius: 12,
  },
  savedSection: { marginTop: 10 },
  sectionHeader: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 15 },
  sectionTitle: { fontSize: 18, fontWeight: "800", color: "#1e293b" },
  emptyBox: {
    padding: 40, alignItems: "center", backgroundColor: "#fff", borderRadius: 20,
    borderWidth: 1, borderColor: "#e2e8f0", borderStyle: "dashed",
  },
  emptyText: { color: "#94a3b8", fontSize: 13 },
  savedCard: {
    backgroundColor: "#fff", borderRadius: 18, padding: 20,
    marginBottom: 12, borderWidth: 1, borderColor: "#f1f5f9", elevation: 1,
  },
  savedQuoteText: { fontSize: 14, color: "#334155", fontStyle: "italic", lineHeight: 20, marginBottom: 10 },
  savedAuthorText: { fontSize: 13, fontWeight: "700", color: "#1e293b" },
  savedDateText: { fontSize: 11, color: "#94a3b8", marginTop: 4 },
});
