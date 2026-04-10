import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  ScrollView,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useFocusEffect, useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ArrowLeft, Camera } from "lucide-react-native";
import * as ImagePicker from "expo-image-picker";

export default function EditProfileScreen() {
  const router = useRouter();
  const [photo, setPhoto] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [bio, setBio] = useState("Digital Curator & Minimalist Architect. Crafting experiences that breathe in the Digital Atelier. Notes are the seeds of tomorrow's structures.");
  const [location, setLocation] = useState("Jakarta, ID");
  const [theme, setTheme] = useState("Azure Light");

  useFocusEffect(
    useCallback(() => {
      loadUser();
    }, [])
  );

  const loadUser = async () => {
    try {
      const raw = await AsyncStorage.getItem("smartnote_user");
      if (raw) {
        const user = JSON.parse(raw);
        setName(user.name || "");
        setEmail(user.email || "");
        setPhoto(user.photo || null);
        if (user.bio) setBio(user.bio);
        if (user.location) setLocation(user.location);
        if (user.theme) setTheme(user.theme);
      }
    } catch {}
  };

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Izin Diperlukan", "Izinkan akses ke galeri foto kamu.");
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });
    if (!result.canceled && result.assets[0].uri) {
      setPhoto(result.assets[0].uri);
    }
  };

  const saveChanges = async () => {
    try {
      const raw = await AsyncStorage.getItem("smartnote_user");
      const user = raw ? JSON.parse(raw) : {};
      const updated = {
        ...user,
        name: name.trim(),
        email: email.trim(),
        bio,
        location,
        theme,
        photo,
      };
      await AsyncStorage.setItem("smartnote_user", JSON.stringify(updated));
      Alert.alert("Berhasil!", "Profil kamu berhasil diperbarui.", [
        { text: "OK", onPress: () => router.back() },
      ]);
    } catch {
      Alert.alert("Error", "Gagal menyimpan perubahan.");
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <ArrowLeft size={22} color="#1a1a1a" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Profile</Text>
        <View style={styles.headerAvatarWrapper}>
          {photo ? (
            <Image source={{ uri: photo }} style={styles.headerAvatar} />
          ) : (
            <Image
              source={{ uri: "https://avatar.iran.liara.run/public/31" }}
              style={styles.headerAvatar}
            />
          )}
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        {/* Photo picker */}
        <View style={styles.photoSection}>
          <TouchableOpacity style={styles.photoWrapper} onPress={pickImage}>
            {photo ? (
              <Image source={{ uri: photo }} style={styles.photo} />
            ) : (
              <Image
                source={{ uri: "https://avatar.iran.liara.run/public/31" }}
                style={styles.photo}
              />
            )}
            <View style={styles.cameraBtn}>
              <Camera size={18} color="#fff" />
            </View>
          </TouchableOpacity>
          <Text style={styles.memberSince}>MEMBER SINCE 2023</Text>
          <Text style={styles.photoHint}>Recommended: 1000 × 1000px</Text>
        </View>

        {/* Form fields */}
        <View style={styles.form}>
          <Text style={styles.fieldLabel}>NAMA LENGKAP</Text>
          <TextInput
            style={[styles.input, styles.inputActive]}
            value={name}
            onChangeText={setName}
            placeholder="Nama lengkap"
            placeholderTextColor="#cbd5e1"
          />

          <Text style={styles.fieldLabel}>EMAIL ADDRESS</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="email@example.com"
            placeholderTextColor="#cbd5e1"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.fieldLabel}>BIO</Text>
          <TextInput
            style={[styles.input, styles.bioInput]}
            value={bio}
            onChangeText={setBio}
            placeholder="Ceritakan tentang dirimu..."
            placeholderTextColor="#cbd5e1"
            multiline
            textAlignVertical="top"
          />

          {/* Location & Theme row */}
          <View style={styles.metaRow}>
            <View style={styles.metaCard}>
              <Text style={styles.metaLabel}>LOCATION</Text>
              <TextInput
                style={styles.metaInput}
                value={location}
                onChangeText={setLocation}
                placeholder="Kota, Negara"
                placeholderTextColor="#cbd5e1"
              />
            </View>
            <View style={styles.metaCard}>
              <Text style={styles.metaLabel}>THEME</Text>
              <TextInput
                style={styles.metaInput}
                value={theme}
                onChangeText={setTheme}
                placeholder="Tema"
                placeholderTextColor="#cbd5e1"
              />
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom buttons */}
      <View style={styles.bottomRow}>
        <TouchableOpacity style={styles.discardBtn} onPress={() => router.back()}>
          <Text style={styles.discardText}>Discard{"\n"}Changes</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.saveBtn} onPress={saveChanges}>
          <Text style={styles.saveBtnText}>✓  Save Changes</Text>
        </TouchableOpacity>
      </View>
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
  backBtn: { padding: 4 },
  headerTitle: { fontSize: 20, fontWeight: "800", color: "#1a1a1a" },
  headerAvatarWrapper: { width: 36, height: 36, borderRadius: 18, overflow: "hidden" },
  headerAvatar: { width: 36, height: 36, borderRadius: 18 },
  scroll: { paddingBottom: 120 },
  photoSection: { alignItems: "center", paddingVertical: 24 },
  photoWrapper: { position: "relative", marginBottom: 14 },
  photo: { width: 130, height: 130, borderRadius: 24 },
  cameraBtn: {
    position: "absolute",
    bottom: 4,
    right: 4,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#3b82f6",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#fff",
  },
  memberSince: {
    fontSize: 11,
    fontWeight: "700",
    color: "#94a3b8",
    letterSpacing: 1,
  },
  photoHint: { fontSize: 12, color: "#cbd5e1", marginTop: 4 },
  form: { paddingHorizontal: 20 },
  fieldLabel: {
    fontSize: 10,
    fontWeight: "700",
    color: "#3b82f6",
    letterSpacing: 1,
    marginTop: 20,
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: "#1e293b",
    borderWidth: 1.5,
    borderColor: "#e2e8f0",
  },
  inputActive: { borderColor: "#3b82f6" },
  bioInput: {
    minHeight: 120,
    lineHeight: 22,
  },
  metaRow: { flexDirection: "row", gap: 12, marginTop: 20 },
  metaCard: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1.5,
    borderColor: "#e2e8f0",
  },
  metaLabel: {
    fontSize: 9,
    fontWeight: "700",
    color: "#94a3b8",
    letterSpacing: 1,
    marginBottom: 6,
  },
  metaInput: { fontSize: 14, fontWeight: "600", color: "#1e293b", padding: 0 },
  bottomRow: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    paddingVertical: 20,
    backgroundColor: "#f0f4f8",
    borderTopWidth: 1,
    borderTopColor: "#e2e8f0",
  },
  discardBtn: { padding: 10 },
  discardText: { fontSize: 13, color: "#94a3b8", fontWeight: "600", textAlign: "center" },
  saveBtn: {
    flex: 1,
    marginLeft: 16,
    backgroundColor: "#3b82f6",
    borderRadius: 20,
    paddingVertical: 16,
    alignItems: "center",
    shadowColor: "#3b82f6",
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  saveBtnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
