// app/index.tsx
import { useEffect } from "react";
import { View, ActivityIndicator } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

export default function Index() {
  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const token = await AsyncStorage.getItem("userToken");
    const role = await AsyncStorage.getItem("userRole"); // Ambil info role

    if (token) {
      // Jika punya token, cek dia siapa?
      if (role === "admin") {
        router.replace("/(admin)/orders");
      } else {
        router.replace("/(tabs)");
      }
    } else {
      // Jika tidak ada token, suruh login
      router.replace("/(auth)/login");
    }
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fff",
      }}
    >
      <ActivityIndicator size="large" color="#0071e3" />
    </View>
  );
}
