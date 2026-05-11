// app/(auth)/register.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from "react-native";
import { router } from "expo-router";
import { Mail, Lock, User } from "lucide-react-native";
import api from "../../utils/axios";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    try {
      setLoading(true);
      // Di Laravel, pastikan endpoint ini mengatur role otomatis 'pembeli'
      await api.post("/register", { name, email, password });
      Alert.alert("Sukses", "Akun berhasil dibuat. Silakan login.");
      router.back();
    } catch (error: any) {
      Alert.alert("Error", "Gagal mendaftar");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Daftar Baru</Text>
      <Text style={styles.subtitle}>Buat ID iBox Anda.</Text>

      <View style={styles.inputBox}>
        <User color="#8e8e93" size={20} style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="Nama Lengkap"
          value={name}
          onChangeText={setName}
        />
      </View>

      <View style={styles.inputBox}>
        <Mail color="#8e8e93" size={20} style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="Email"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
      </View>

      <View style={styles.inputBox}>
        <Lock color="#8e8e93" size={20} style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="Kata Sandi"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={handleRegister}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.btnText}>Daftar</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.back()} style={{ marginTop: 24 }}>
        <Text style={styles.link}>Kembali ke Login</Text>
      </TouchableOpacity>
    </View>
  );
}

// Gunakan style yang sama persis seperti di login.tsx
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 24,
    justifyContent: "center",
  },
  title: { fontSize: 32, fontWeight: "800", color: "#1d1d1f", marginBottom: 4 },
  subtitle: { fontSize: 16, color: "#86868b", marginBottom: 32 },
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f5f7",
    height: 56,
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  icon: { marginRight: 12 },
  input: { flex: 1, fontSize: 16, color: "#1d1d1f" },
  button: {
    backgroundColor: "#0071e3",
    height: 56,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 8,
  },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  link: {
    color: "#0071e3",
    fontSize: 14,
    textAlign: "center",
    fontWeight: "500",
  },
});
