// app/(auth)/login.tsx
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
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { Mail, Lock } from "lucide-react-native";
import api from "../../utils/axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

const handleLogin = async () => {
  if (!email || !password) return Alert.alert("Oops", "Lengkapi data login");
  try {
    setLoading(true);
    const response = await api.post("/login", { email, password });

    if (response.data.success) {
      // 1. Simpan Token dan Role ke memori HP
      await AsyncStorage.setItem("userToken", response.data.token);
      await AsyncStorage.setItem("userRole", response.data.user.role); // Pastikan tabel users di Laravel punya kolom 'role'

      // 2. Cabangkan Arah Halaman!
      if (response.data.user.role === "admin") {
        router.replace("/(admin)/orders"); // Lempar ke area Admin
      } else {
        router.replace("/(tabs)"); // Lempar ke area Pembeli
      }
    }
  } catch (error: any) {
    Alert.alert("Error", error.response?.data?.message || "Gagal masuk");
  } finally {
    setLoading(false);
  }
};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>iBox</Text>
      <Text style={styles.subtitle}>Masuk ke akun Anda.</Text>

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
        onPress={handleLogin}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.btnText}>Masuk</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => router.push("/(auth)/register")}
        style={{ marginTop: 24 }}
      >
        <Text style={styles.link}>Belum punya akun? Daftar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 24,
    justifyContent: "center",
  },
  title: {
    fontSize: 40,
    fontWeight: "800",
    color: "#1d1d1f",
    marginBottom: 4,
    letterSpacing: -1,
  },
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
