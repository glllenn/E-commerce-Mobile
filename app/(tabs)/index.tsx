import React, { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import {
  ShoppingBag,
  Menu,
  Search,
  Monitor,
  Smartphone,
  Tablet,
  Watch,
} from "lucide-react-native";
import { router } from "expo-router";
import { BlurView } from "expo-blur";
import api from "../../utils/axios";

const { width } = Dimensions.get("window");

const BANNERS = [
  {
    id: "1",
    image:
      "https://ibox.co.id/_next/image?url=https%3A%2F%2Fstorage.googleapis.com%2Feraspacelink%2Fpmp%2Fproduction%2Fbanners%2Fimages%2FU92q8ADz8ogQIRB2xb4M0YoxzLi7MtwyDGvo4Og3.jpg&w=640&q=85",
  },
  {
    id: "2",
    image:
      "https://bim4s4kti.eraspace.com/media/wysiwyg/Banner-2026/mobile_600x500-100_5_.jpg.jpeg?rand=1777091935",
  },
];

const CATEGORIES = [
  { id: "1", name: "Mac", icon: <Monitor color="#1d1d1f" size={20} /> },
  { id: "2", name: "iPhone", icon: <Smartphone color="#1d1d1f" size={20} /> },
  { id: "3", name: "iPad", icon: <Tablet color="#1d1d1f" size={20} /> },
  { id: "4", name: "Watch", icon: <Watch color="#1d1d1f" size={20} /> },
];

export default function HomeTab() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeBanner, setActiveBanner] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    api
      .get("/products")
      .then((res) => setProducts(res.data.data))
      .finally(() => setLoading(false));

    // Autoplay Banner
    const interval = setInterval(() => {
      setActiveBanner((prev) => {
        const next = prev === BANNERS.length - 1 ? 0 : prev + 1;
        flatListRef.current?.scrollToIndex({ index: next, animated: true });
        return next;
      });
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const renderHeader = () => (
    <View style={styles.headerContent}>
      {/* Alert Biru Inline */}
      <View style={styles.promoAlert}>
        <Text style={styles.promoText}>
          Waspada penipuan mengatasnamakan iBox.{" "}
          <Text style={{ fontWeight: "700" }}>Info</Text>
        </Text>
      </View>

      {/* Kategori Horizontal (Pills) */}
      <View style={styles.categoryScroll}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16 }}
        >
          {CATEGORIES.map((cat) => (
            <TouchableOpacity key={cat.id} style={styles.catPill}>
              {cat.icon}
              <Text style={styles.catPillText}>{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Banner Utama Rounded */}
      <View style={styles.bannerWrap}>
        <FlatList
          ref={flatListRef}
          data={BANNERS}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={(e) =>
            setActiveBanner(
              Math.round(e.nativeEvent.contentOffset.x / (width - 32)),
            )
          }
          renderItem={({ item }) => (
            <View style={styles.bannerSlide}>
              <Image
                source={{ uri: item.image }}
                style={styles.bannerImg}
                resizeMode="cover"
              />
            </View>
          )}
        />
        <View style={styles.pagination}>
          {BANNERS.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                {
                  backgroundColor:
                    activeBanner === i ? "#1d1d1f" : "rgba(0,0,0,0.2)",
                },
              ]}
            />
          ))}
        </View>
      </View>

      {/* Judul Seksi */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Rekomendasi Spesial</Text>
        <Text style={styles.sectionSub}>Temukan produk Apple impian Anda.</Text>
      </View>
    </View>
  );

  const renderProduct = ({ item }: any) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(`/product/${item.id}`)}
      activeOpacity={0.9}
    >
      <View style={styles.imgBox}>
        <Image
          source={{ uri: `http://172.16.0.72:8000/storage/${item.gambar}` }}
          style={styles.productImg}
          resizeMode="contain"
        />
      </View>
      <View style={styles.cardInfo}>
        <Text style={styles.newTag}>BARU</Text>
        <Text style={styles.pName} numberOfLines={2}>
          {item.nama_barang}
        </Text>
        <Text style={styles.pPrice}>
          Rp {item.harga.toLocaleString("id-ID")}
        </Text>
      </View>
    </TouchableOpacity>
  );

  if (loading)
    return (
      <View style={styles.center}>
        <ActivityIndicator color="#0071e3" />
      </View>
    );

  return (
    <View style={styles.container}>
      {/* Top Navbar Blur Melayang */}
      <BlurView intensity={80} tint="light" style={styles.topNav}>
        <View style={styles.navSafeArea}>
          <TouchableOpacity>
            <Menu color="#1d1d1f" size={24} />
          </TouchableOpacity>
          <Text style={styles.logo}>iBox</Text>
          <View style={styles.navIcons}>
            <TouchableOpacity style={{ marginRight: 16 }}>
              <Search color="#1d1d1f" size={22} />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.push("/(tabs)/history")}>
              <ShoppingBag color="#1d1d1f" size={22} />
            </TouchableOpacity>
          </View>
        </View>
      </BlurView>

      <FlatList
        data={products}
        numColumns={2}
        ListHeaderComponent={renderHeader}
        renderItem={renderProduct}
        contentContainerStyle={styles.mainScroll}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fbfbfd" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },

  // Top Navbar Glassmorphism
  topNav: {
    position: "absolute",
    top: 0,
    width: "100%",
    zIndex: 100,
    borderBottomWidth: 1,
    borderColor: "rgba(0,0,0,0.05)",
  },
  navSafeArea: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 60,
    paddingBottom: 15,
    paddingHorizontal: 20,
  },
  logo: {
    fontSize: 22,
    fontWeight: "800",
    letterSpacing: -0.5,
    color: "#1d1d1f",
  },
  navIcons: { flexDirection: "row", alignItems: "center" },

  // Spacing untuk konten di bawah Navbar melayang
  mainScroll: { paddingTop: 110, paddingBottom: 120 },
  headerContent: { paddingBottom: 10 },

  // Promo Biru
  promoAlert: {
    backgroundColor: "#e5f0fa",
    marginHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  },
  promoText: { color: "#0071e3", fontSize: 12, fontWeight: "500" },

  // Kategori
  categoryScroll: { marginBottom: 25 },
  catPill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginRight: 12,
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 5,
    elevation: 1,
    borderWidth: 1,
    borderColor: "#f5f5f7",
  },
  catPillText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1d1d1f",
    marginLeft: 8,
  },

  // Banner
  bannerWrap: {
    marginHorizontal: 16,
    height: 200,
    borderRadius: 20,
    overflow: "hidden",
    backgroundColor: "#f5f5f7",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    marginBottom: 25,
  },
  bannerSlide: { width: width - 32, height: 200 },
  bannerImg: { width: "100%", height: "100%" },
  pagination: {
    flexDirection: "row",
    position: "absolute",
    bottom: 12,
    alignSelf: "center",
  },
  dot: { width: 6, height: 6, borderRadius: 3, marginHorizontal: 4 },

  // Judul
  sectionHeader: { paddingHorizontal: 20, marginBottom: 15 },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: "#1d1d1f",
    letterSpacing: -0.5,
  },
  sectionSub: { fontSize: 14, color: "#86868b", marginTop: 4 },

  // Kartu Produk
  columnWrapper: { justifyContent: "space-between", paddingHorizontal: 16 },
  card: {
    width: width / 2 - 24,
    backgroundColor: "#fff",
    borderRadius: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#f5f5f7",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 1,
  },
  imgBox: {
    height: 150,
    backgroundColor: "#fbfbfd",
    justifyContent: "center",
    alignItems: "center",
    padding: 15,
    borderBottomWidth: 1,
    borderColor: "#f5f5f7",
  },
  productImg: { width: "100%", height: "100%" },
  cardInfo: { padding: 14 },
  newTag: {
    color: "#bf4800",
    fontSize: 10,
    fontWeight: "800",
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  pName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1d1d1f",
    height: 40,
    lineHeight: 20,
  },
  pPrice: { fontSize: 14, fontWeight: "700", color: "#0071e3", marginTop: 8 },
});
  