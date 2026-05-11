// app/(tabs)/history.tsx
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  RefreshControl,
} from "react-native";
import api from "../../utils/axios";

export default function HistoryTab() {
  const [history, setHistory] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const fetchHistory = async () => {
    setRefreshing(true);
    try {
      const res = await api.get("/history");
      setHistory(res.data.data);
    } catch (err) {}
    setRefreshing(false);
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const getStatusColor = (status: string) => {
    if (status === "Selesai") return { bg: "#e8f5e9", text: "#166534" };
    if (status === "Pengantaran") return { bg: "#eff6ff", text: "#0071e3" };
    return { bg: "#fef3c7", text: "#9a3412" };
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Riwayat Pesanan</Text>
      </View>
      <FlatList
        data={history}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={fetchHistory} />
        }
        contentContainerStyle={{ padding: 16 }}
        ListEmptyComponent={
          <Text
            style={{ textAlign: "center", marginTop: 40, color: "#86868b" }}
          >
            Belum ada transaksi.
          </Text>
        }
        renderItem={({ item }: any) => {
          const status = item.order_update?.status || "Proses";
          const colors = getStatusColor(status);
          return (
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.date}>INV-{item.id}0092</Text>
                <View style={[styles.badge, { backgroundColor: colors.bg }]}>
                  <Text style={[styles.badgeText, { color: colors.text }]}>
                    {status}
                  </Text>
                </View>
              </View>
              <View style={styles.content}>
                <Image
                  source={{
                    uri: `http://10.0.2.2:8000/storage/${item.product.gambar}`,
                  }}
                  style={styles.img}
                  resizeMode="contain"
                />
                <View style={styles.details}>
                  <Text style={styles.name}>{item.product.nama_barang}</Text>
                  <Text style={styles.total}>
                    Rp {item.total_harga.toLocaleString("id-ID")}
                  </Text>
                </View>
              </View>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fbfbfd" },
  header: {
    paddingTop: 60,
    paddingBottom: 16,
    paddingHorizontal: 20,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderColor: "#e5e5ea",
  },
  title: { fontSize: 24, fontWeight: "700" },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.04,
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
  date: { fontSize: 13, color: "#86868b" },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  badgeText: { fontSize: 10, fontWeight: "700", textTransform: "uppercase" },
  content: { flexDirection: "row", alignItems: "center" },
  img: {
    width: 60,
    height: 60,
    backgroundColor: "#f5f5f7",
    borderRadius: 8,
    marginRight: 12,
  },
  details: { flex: 1 },
  name: { fontSize: 15, fontWeight: "600", marginBottom: 4 },
  total: { fontSize: 14, fontWeight: "700", color: "#0071e3" },
});
