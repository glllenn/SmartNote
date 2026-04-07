import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import {
  DrawerContentScrollView,
} from "@react-navigation/drawer";
import {
  FileText,
  Star,
  Archive,
  Trash2,
  Settings,
  CheckCircle,
} from "lucide-react-native";

export default function CustomDrawer(props: any) {
  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={styles.container}
    >
      {/* Profile Section */}
      <View style={styles.profileSection}>
        <Image
          source={{ uri: "https://avatar.iran.liara.run/public/31" }}
          style={styles.avatar}
        />
        <View style={styles.nameRow}>
          <Text style={styles.userName}>Alex Rivera</Text>
          <CheckCircle size={14} color="#3b82f6" fill="#3b82f6" />
        </View>
        <Text style={styles.userEmail}>alex.rivera@smartnote.ai</Text>
        <Text style={styles.premiumBadge}>PREMIUM MEMBER</Text>
      </View>

      {/* Menu Items */}
      <View style={styles.menuSection}>
        <DrawerItem
          icon={<FileText size={20} color="#3b82f6" />}
          label="All Notes"
          active
        />
        <DrawerItem
          icon={<Star size={20} color="#64748b" />}
          label="Favorites"
        />
        <DrawerItem
          icon={<Archive size={20} color="#64748b" />}
          label="Archive"
        />
        <DrawerItem icon={<Trash2 size={20} color="#64748b" />} label="Trash" />

        <View style={styles.divider} />

        <DrawerItem
          icon={<Settings size={20} color="#64748b" />}
          label="Settings"
        />
      </View>

      <Text style={styles.footerLogo}>SmartNote</Text>
    </DrawerContentScrollView>
  );
}

function DrawerItem({ icon, label, active = false }: any) {
  return (
    <TouchableOpacity style={[styles.drawerItem, active && styles.activeItem]}>
      {icon}
      <Text style={[styles.drawerLabel, active && styles.activeLabel]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa" },
  profileSection: { padding: 20, paddingTop: 40 },
  avatar: { width: 60, height: 60, borderRadius: 20, marginBottom: 15 },
  nameRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  userName: { fontSize: 18, fontWeight: "800", color: "#1a1a1a" },
  userEmail: { fontSize: 13, color: "#64748b", marginTop: 2 },
  premiumBadge: {
    color: "#3b82f6",
    fontSize: 11,
    fontWeight: "800",
    marginTop: 10,
  },
  menuSection: { marginTop: 20, paddingHorizontal: 10 },
  drawerItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    borderRadius: 12,
    gap: 15,
    marginBottom: 5,
  },
  activeItem: { backgroundColor: "#eff6ff" },
  drawerLabel: { fontSize: 15, color: "#64748b", fontWeight: "600" },
  activeLabel: { color: "#3b82f6" },
  divider: {
    height: 1,
    backgroundColor: "#e2e8f0",
    marginVertical: 20,
    marginHorizontal: 10,
  },
  footerLogo: {
    textAlign: "center",
    color: "#3b82f6",
    fontWeight: "900",
    fontSize: 20,
    marginTop: "auto",
    marginBottom: 20,
  },
});
