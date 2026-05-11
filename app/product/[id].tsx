import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { ChevronLeft, ShoppingBag } from "lucide-react-native";
import api from "../../utils/axios";

export default function ProductDetail() {
  const { id } = useLocalSearchParams();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [buying, setBuying] = useState(false);

  useEffect(() => {
    api.get("/products").then((res) => {
      const found = res.data.data.find((p: any) => p.id.toString() === id);
      setProduct(found);
      setLoading(false);
    });
  }, [id]);

  const handleCheckout = async () => {
    Alert.alert("Konfirmasi", "Beli produk ini?", [
      { text: "Batal", style: "cancel" },
      { text: "Ya, Beli", onPress: processCheckout },
    ]);
  };

  const processCheckout = async () => {
    setBuying(true);
    try {
      const res = await api.post(`/checkout/${id}`);
      if (res.data.success) {
        Alert.alert("Berhasil!", "Silakan cek riwayat pesanan.");
        router.push("/(tabs)/history");
      }
    } catch (e) {
      Alert.alert("Gagal", "Terjadi kesalahan sistem atau stok habis.");
    } finally {
      setBuying(false);
    }
  };

  if (loading)
    return (
      <View style={styles.center}>
        <ActivityIndicator color="#0071e3" />
      </View>
    );
  if (!product)
    return (
      <View style={styles.center}>
        <Text>Produk tidak ditemukan</Text>
      </View>
    );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <ChevronLeft color="#1d1d1f" size={28} />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {product.nama_barang}
        </Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.imageContainer}>
          <Image
            source={{
              uri: `http://172.16.0.72:8000/storage/${product.gambar}`,
            }}
            style={styles.mainImage}
            resizeMode="contain"
          />
        </View>

        <View style={styles.content}>
          <Text style={styles.badge}>Baru</Text>
          <Text style={styles.title}>{product.nama_barang}</Text>
          <Text style={styles.price}>
            Rp {product.harga.toLocaleString("id-ID")}
          </Text>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>Deskripsi Produk</Text>
          <Text style={styles.desc}>{product.deskripsi}</Text>

          <View style={styles.stockBox}>
            <Text style={styles.stockText}>Tersedia: {product.stok} unit</Text>
          </View>
        </View>
      </ScrollView>

      {/* Floating Bottom Action */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={[
            styles.buyBtn,
            product.stok < 1 && { backgroundColor: "#d2d2d7" },
          ]}
          onPress={handleCheckout}
          disabled={product.stok < 1 || buying}
        >
          {buying ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <ShoppingBag color="#fff" size={20} style={{ marginRight: 8 }} />
              <Text style={styles.buyBtnText}>
                {product.stok > 0 ? "Beli Sekarang" : "Stok Habis"}
              </Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderColor: "#f5f5f7",
  },
  backBtn: { padding: 4 },
  headerTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1d1d1f",
    flex: 1,
    textAlign: "center",
    marginHorizontal: 10,
  },
  imageContainer: {
    width: "100%",
    height: 350,
    backgroundColor: "#fbfbfd",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  mainImage: { width: "100%", height: "100%" },
  content: { padding: 24 },
  badge: { color: "#bf4800", fontSize: 12, fontWeight: "700", marginBottom: 8 },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1d1d1f",
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  price: { fontSize: 22, fontWeight: "700", color: "#0071e3" },
  divider: { height: 1, backgroundColor: "#e5e5ea", marginVertical: 24 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1d1d1f",
    marginBottom: 12,
  },
  desc: { fontSize: 15, color: "#424245", lineHeight: 24 },
  stockBox: {
    marginTop: 24,
    padding: 16,
    backgroundColor: "#f5f5f7",
    borderRadius: 12,
    alignItems: "center",
  },
  stockText: { fontSize: 14, fontWeight: "600", color: "#1d1d1f" },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    padding: 20,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderColor: "#e5e5ea",
  },
  buyBtn: {
    backgroundColor: "#0071e3",
    height: 54,
    borderRadius: 27,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  buyBtnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
