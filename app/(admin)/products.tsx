import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from "react-native";
import { BlurView } from "expo-blur";
import { Plus, Edit2, Trash2 } from "lucide-react-native";
import api from "../../utils/axios";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const res = await api.get("/products"); // Menggunakan endpoint public yang sudah ada
      setProducts(res.data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = (id: number, name: string) => {
    Alert.alert("Hapus Produk", `Yakin ingin menghapus ${name}?`, [
      { text: "Batal", style: "cancel" },
      {
        text: "Hapus",
        style: "destructive",
        onPress: async () => {
          try {
            await api.delete(`/admin/products/${id}`);
            fetchProducts();
          } catch (error) {
            Alert.alert("Gagal", "Tidak dapat menghapus produk.");
          }
        },
      },
    ]);
  };

  const renderProduct = ({ item }: any) => (
    <View style={styles.card}>
      <Image
        source={{ uri: `http://172.16.0.72:8000/storage/${item.gambar}` }}
        style={styles.image}
        resizeMode="contain"
      />
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>
          {item.nama_barang}
        </Text>
        <Text style={styles.price}>
          Rp {item.harga.toLocaleString("id-ID")}
        </Text>
        <Text style={styles.stock}>Stok: {item.stok}</Text>
      </View>
      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => Alert.alert("Info", "Arahkan ke form edit")}
        >
          <Edit2 color="#0071e3" size={18} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => handleDelete(item.id, item.nama_barang)}
        >
          <Trash2 color="#ff3b30" size={18} />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <BlurView intensity={80} tint="light" style={styles.header}>
        <Text style={styles.title}>Katalog Produk</Text>
      </BlurView>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator color="#000" />
        </View>
      ) : (
        <FlatList
          data={products}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderProduct}
          contentContainerStyle={styles.listContent}
        />
      )}

      {/* Floating Action Button untuk Tambah Produk */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() =>
          Alert.alert("Info", "Buka modal/halaman form tambah produk")
        }
      >
        <Plus color="#fff" size={28} />
      </TouchableOpacity>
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
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
    alignItems: "center",
  },
  image: {
    width: 60,
    height: 60,
    backgroundColor: "#fbfbfd",
    borderRadius: 8,
    marginRight: 12,
  },
  info: { flex: 1 },
  name: { fontSize: 14, fontWeight: "600", color: "#1d1d1f" },
  price: { fontSize: 13, fontWeight: "700", color: "#0071e3", marginTop: 4 },
  stock: { fontSize: 11, color: "#86868b", marginTop: 2 },
  actions: { flexDirection: "row", gap: 8 },
  actionBtn: { padding: 8, backgroundColor: "#f5f5f7", borderRadius: 8 },
  fab: {
    position: "absolute",
    bottom: 85,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#1d1d1f",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
});
