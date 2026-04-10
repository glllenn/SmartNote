import React, { useState, useCallback } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { DrawerContentScrollView } from "@react-navigation/drawer";
import { useRouter } from "expo-router";
import { useFocusEffect } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  FileText, Star, Archive, Trash2, Settings, CheckCircle,
} from "lucide-react-native";

export default function CustomDrawer(props: any) {
  const router = useRouter();
  const [userName, setUserName] = useState("Pengguna");
  const [userEmail, setUserEmail] = useState("user@smartnote.ai");
  const [userPhoto, setUserPhoto] = useState<string | null>(null);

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
        setUserName(user.name || "Pengguna");
        setUserEmail(user.email || "user@smartnote.ai");
        setUserPhoto(user.photo || null);
      }
    } catch {}
  };

  const navigate = (path: string) => {
    props.navigation.closeDrawer();
    setTimeout(() => router.push(path as any), 200);
  };

  return (
    <DrawerContentScrollView {...props} contentContainerStyle={styles.container}>
      {/* Profile — tap buka halaman profil */}
      <TouchableOpacity
        style={styles.profileSection}
        onPress={() => navigate("/drawer/screens/profile")}
      >
        {userPhoto ? (
          <Image source={{ uri: userPhoto }} style={styles.avatar} />
        ) : (
          <Image
            source={{ uri: "https://avatar.iran.liara.run/public/31" }}
            style={styles.avatar}
          />
        )}
        <View style={styles.nameRow}>
          <Text style={styles.userName}>{userName}</Text>
          <CheckCircle size={14} color="#3b82f6" fill="#3b82f6" />
        </View>
        <Text style={styles.userEmail}>{userEmail}</Text>
        <Text style={styles.premiumBadge}>PREMIUM MEMBER</Text>
      </TouchableOpacity>

      {/* Menu */}
      <View style={styles.menuSection}>
        <DrawerItem
          icon={<FileText size={20} color="#3b82f6" />}
          label="All Notes"
          active
          onPress={() => navigate("/drawer")}
        />
        <DrawerItem
          icon={<Star size={20} color="#64748b" />}
          label="Favorites"
          onPress={() => navigate("/drawer/screens/favorites")}
        />
        <DrawerItem
          icon={<Archive size={20} color="#64748b" />}
          label="Archive"
          onPress={() => navigate("/drawer/screens/archive")}
        />
        <DrawerItem
          icon={<Trash2 size={20} color="#64748b" />}
          label="Trash"
          onPress={() => navigate("/drawer/screens/trash")}
        />
        <View style={styles.divider} />
        <DrawerItem
          icon={<Settings size={20} color="#64748b" />}
          label="Settings"
          onPress={() => navigate("/drawer/screens/settings")}
        />
      </View>

      <Text style={styles.footerLogo}>SmartNote</Text>
    </DrawerContentScrollView>
  );
}

function DrawerItem({ icon, label, active = false, onPress }: any) {
  return (
    <TouchableOpacity
      style={[styles.drawerItem, active && styles.activeItem]}
      onPress={onPress}
    >
      {icon}
      <Text style={[styles.drawerLabel, active && styles.activeLabel]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa" },
  profileSection: { padding: 20, paddingTop: 40 },
  avatar: { width: 64, height: 64, borderRadius: 20, marginBottom: 15 },
  nameRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  userName: { fontSize: 18, fontWeight: "800", color: "#1a1a1a" },
  userEmail: { fontSize: 13, color: "#64748b", marginTop: 2 },
  premiumBadge: { color: "#3b82f6", fontSize: 11, fontWeight: "800", marginTop: 10 },
  menuSection: { marginTop: 20, paddingHorizontal: 10 },
  drawerItem: {
    flexDirection: "row", alignItems: "center",
    padding: 15, borderRadius: 12, gap: 15, marginBottom: 5,
  },
  activeItem: { backgroundColor: "#eff6ff" },
  drawerLabel: { fontSize: 15, color: "#64748b", fontWeight: "600" },
  activeLabel: { color: "#3b82f6" },
  divider: {
    height: 1, backgroundColor: "#e2e8f0",
    marginVertical: 20, marginHorizontal: 10,
  },
  footerLogo: {
    textAlign: "center", color: "#3b82f6", fontWeight: "900",
    fontSize: 20, marginTop: "auto", marginBottom: 20,
  },
});
