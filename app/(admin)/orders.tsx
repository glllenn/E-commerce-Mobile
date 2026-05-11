import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
} from "react-native";
import { BlurView } from "expo-blur";
import api from "../../utils/axios";
import { LogOut } from "lucide-react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

const STATUS_OPTIONS = ["Proses", "Packing", "Pengantaran", "Selesai"];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const res = await api.get("/admin/orders");
      setOrders(res.data.data);
    } catch (error) {
      console.log("Error fetching orders");
    } finally {
      setLoading(false);
    }
  };

  const handleAdminLogout = async () => {
    await api.post("/logout").catch(() => {});
    await AsyncStorage.removeItem("userToken");
    await AsyncStorage.removeItem("userRole"); // <--- PENTING UNTUK ADMIN
    router.replace("/(auth)/login");
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (id: number, newStatus: string) => {
    try {
      await api.post(`/admin/orders/${id}/status`, { status: newStatus });
      fetchOrders(); // Refresh data setelah update
    } catch (error) {
      Alert.alert("Gagal", "Tidak dapat memperbarui status pesanan.");
    }
  };

  const renderOrder = ({ item }: any) => {
    const currentStatus = item.order_update?.status || "Proses";

    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.orderId}>INV-{item.id}0092</Text>
          <Text style={styles.orderDate}>
            {new Date(item.created_at).toLocaleDateString()}
          </Text>
        </View>

        <View style={styles.cardBody}>
          <Text style={styles.productName}>{item.product?.nama_barang}</Text>
          <Text style={styles.price}>
            Rp {item.total_harga.toLocaleString("id-ID")}
          </Text>
          <Text style={styles.buyer}>Pembeli: {item.user?.name}</Text>
        </View>

        {/* Action Pills untuk Update Status */}
        <Text style={styles.statusLabel}>Ubah Status Pesanan:</Text>
        <View style={styles.statusContainer}>
          {STATUS_OPTIONS.map((status) => {
            const isActive = currentStatus === status;
            return (
              <TouchableOpacity
                key={status}
                style={[styles.statusPill, isActive && styles.activePill]}
                onPress={() => updateStatus(item.id, status)}
                disabled={isActive}
              >
                <Text
                  style={[styles.statusText, isActive && styles.activeText]}
                >
                  {status}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <BlurView
        intensity={80}
        tint="light"
        style={[
          styles.header,
          {
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          },
        ]}
      >
        <Text style={styles.title}>Kelola Pesanan</Text>
        <TouchableOpacity onPress={handleAdminLogout} style={{ padding: 5 }}>
          <LogOut color="#ff3b30" size={24} />
        </TouchableOpacity>
      </BlurView>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator color="#000" />
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderOrder}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f7" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  header: {
    paddingTop: 60,
    paddingBottom: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderColor: "#e5e5ea",
    zIndex: 10,
  },
  title: { fontSize: 24, fontWeight: "800", color: "#1d1d1f" },
  listContent: { padding: 16, paddingBottom: 100 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 1,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderColor: "#f5f5f7",
    paddingBottom: 12,
    marginBottom: 12,
  },
  orderId: { fontSize: 14, fontWeight: "700", color: "#1d1d1f" },
  orderDate: { fontSize: 12, color: "#86868b" },
  cardBody: { marginBottom: 16 },
  productName: { fontSize: 16, fontWeight: "600", color: "#1d1d1f" },
  price: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0071e3",
    marginVertical: 4,
  },
  buyer: { fontSize: 13, color: "#424245" },
  statusLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#86868b",
    marginBottom: 8,
  },
  statusContainer: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  statusPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: "#f5f5f7",
    borderWidth: 1,
    borderColor: "#e5e5ea",
  },
  activePill: { backgroundColor: "#1d1d1f", borderColor: "#1d1d1f" },
  statusText: { fontSize: 11, fontWeight: "600", color: "#86868b" },
  activeText: { color: "#fff" },
});
