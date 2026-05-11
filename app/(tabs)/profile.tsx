import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { User, LogOut, MapPin } from "lucide-react-native";
import api from "../../utils/axios";

export default function ProfileTab() {
  const [user, setUser] = useState<any>(null);
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    api
      .get("/user")
      .then((res) => setUser(res.data.data))
      .catch(() => {});
  }, []);

  const handleSaveProfile = () => {
    // Simulasi simpan data
    Alert.alert("Sukses", "Data alamat dan profil berhasil disimpan!");
  };

const handleLogout = async () => {
  // 1. Panggil API logout di Laravel (opsional, untuk menghapus token di database)
  await api.post("/logout").catch(() => {});

  // 2. Hapus ingatan di HP
  await AsyncStorage.removeItem("userToken");
  await AsyncStorage.removeItem("userRole"); // <--- TARUH DI SINI

  // 3. Lempar kembali ke halaman Login
  router.replace("/(auth)/login");
};
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Akun iBox</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 110 }}
      >
        <View style={styles.card}>
          <View style={styles.avatar}>
            <User color="#fff" size={32} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{user?.name || "Memuat..."}</Text>
            <Text style={styles.email}>{user?.email}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Data Pribadi & Alamat</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Nomor Telepon</Text>
            <TextInput
              style={styles.input}
              placeholder="+62 8..."
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Alamat Lengkap Pengiriman</Text>
            <TextInput
              style={[styles.input, { height: 80, paddingTop: 12 }]}
              placeholder="Detail jalan, rt/rw, patokan..."
              value={address}
              onChangeText={setAddress}
              multiline
            />
          </View>

          <TouchableOpacity style={styles.saveBtn} onPress={handleSaveProfile}>
            <Text style={styles.saveBtnText}>Simpan Perubahan</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <LogOut color="#ff3b30" size={20} style={{ marginRight: 8 }} />
          <Text style={styles.logoutText}>Keluar dari Akun</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f7" },
  header: {
    paddingTop: 60,
    paddingBottom: 16,
    paddingHorizontal: 20,
    backgroundColor: "#fff",
  },
  title: { fontSize: 28, fontWeight: "800" },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 20,
    marginTop: 16,
    alignItems: "center",
    marginHorizontal: 16,
    borderRadius: 20,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#0071e3",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  name: { fontSize: 18, fontWeight: "700", color: "#1d1d1f" },
  email: { fontSize: 14, color: "#86868b", marginTop: 4 },
  section: {
    backgroundColor: "#fff",
    marginTop: 16,
    padding: 20,
    marginHorizontal: 16,
    borderRadius: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1d1d1f",
    marginBottom: 16,
  },
  inputGroup: { marginBottom: 16 },
  label: { fontSize: 13, color: "#86868b", marginBottom: 8, fontWeight: "500" },
  input: {
    backgroundColor: "#f5f5f7",
    height: 48,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 15,
    color: "#1d1d1f",
  },
  saveBtn: {
    backgroundColor: "#1d1d1f",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
  },
  saveBtnText: { color: "#fff", fontWeight: "600", fontSize: 15 },
  logoutBtn: {
    flexDirection: "row",
    backgroundColor: "#fff",
    marginVertical: 24,
    padding: 16,
    justifyContent: "center",
    marginHorizontal: 16,
    borderRadius: 20,
  },
  logoutText: { fontSize: 16, fontWeight: "600", color: "#ff3b30" },
});
