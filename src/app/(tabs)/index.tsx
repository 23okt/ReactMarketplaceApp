import { useRouter } from "expo-router"; // <-- Untuk navigasi
import { useEffect } from "react";
import {
	ActivityIndicator,
	Dimensions,
	FlatList,
	Image,
	ScrollView,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../features/cartSlice"; // <-- Import aksi keranjang
import { fetchProducts } from "../../features/productSlices";
import { AppDispatch, RootState } from "../../store/store";

const LEBAR_LAYAR = Dimensions.get("window").width;

// Data dummy untuk slider promosi
const BANNERS = [
	{
		id: "1",
		image:
			"https://img.freepik.com/free-vector/gradient-sale-background_23-2148895825.jpg",
	},
	{
		id: "2",
		image:
			"https://img.freepik.com/free-vector/gradient-super-sale-background_23-2149021798.jpg",
	},
];

export default function Beranda() {
	const dispatch = useDispatch<AppDispatch>();
	const router = useRouter(); // Inisialisasi router
	const { items, loading, error } = useSelector(
		(state: RootState) => state.products,
	);

	// Mengambil total barang di keranjang untuk notifikasi simpel
	const cartItems = useSelector((state: RootState) => state.cart.items);
	const totalCart = cartItems.reduce((total, item) => total + item.quantity, 0);

	useEffect(() => {
		dispatch(fetchProducts());
	}, [dispatch]);

	// Komponen Image Slider
	const renderHeader = () => (
		<View style={styles.headerContainer}>
			{totalCart > 0 && (
				<Text style={styles.infoKeranjang}>
					🛒 {totalCart} barang di keranjang
				</Text>
			)}
			<ScrollView
				horizontal
				pagingEnabled
				showsHorizontalScrollIndicator={false}
				style={styles.slider}>
				{BANNERS.map((banner) => (
					<Image
						key={banner.id}
						source={{ uri: banner.image }}
						style={styles.bannerImage}
					/>
				))}
			</ScrollView>
			<Text style={styles.judulSeksi}>Rekomendasi Spesial</Text>
		</View>
	);

	if (loading) {
		return (
			<View style={styles.tengah}>
				<ActivityIndicator size="large" color="#007BFF" />
			</View>
		);
	}

	if (error) {
		return (
			<View style={styles.tengah}>
				<Text style={{ color: "red" }}>{error}</Text>
			</View>
		);
	}

	return (
		<View style={styles.wadah}>
			<FlatList
				data={items}
				keyExtractor={(item) => item.id.toString()}
				numColumns={2}
				columnWrapperStyle={styles.barisProduk}
				ListHeaderComponent={renderHeader} // <-- Masukkan slider ke dalam FlatList
				renderItem={({ item }) => (
					// Tekan Card untuk masuk ke Detail
					<TouchableOpacity
						style={styles.kartu}
						onPress={() =>
							router.push({
								pathname: "/detail/detail",
								params: { id: item.id },
							})
						}
						activeOpacity={0.8}>
						<Image
							source={{ uri: item.image }}
							style={styles.gambar}
							resizeMode="contain"
						/>
						<Text style={styles.judul} numberOfLines={2}>
							{item.title}
						</Text>
						<Text style={styles.harga}>${item.price}</Text>

						{/* Tekan Tombol untuk masuk ke Keranjang */}
						<TouchableOpacity
							style={styles.tombolKeranjang}
							onPress={() => dispatch(addToCart(item))}>
							<Text style={styles.teksKeranjang}>+ Add to Cart</Text>
						</TouchableOpacity>
					</TouchableOpacity>
				)}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	tengah: {
		flex: 1,
		justifyContent: "center",
		alignItems: "center",
		backgroundColor: "#f5f5f5",
	},
	wadah: { flex: 1, backgroundColor: "#f5f5f5" },
	headerContainer: { marginBottom: 16 },
	infoKeranjang: {
		backgroundColor: "#4CAF50",
		color: "#fff",
		padding: 10,
		textAlign: "center",
		fontWeight: "bold",
	},
	slider: { height: 180, marginBottom: 16 },
	bannerImage: { width: LEBAR_LAYAR, height: 180, resizeMode: "cover" },
	judulSeksi: {
		fontSize: 18,
		fontWeight: "bold",
		paddingHorizontal: 16,
		marginBottom: 8,
		color: "#333",
	},
	barisProduk: { justifyContent: "space-between", paddingHorizontal: 8 },
	kartu: {
		backgroundColor: "#fff",
		flex: 1,
		margin: 4,
		padding: 12,
		borderRadius: 12,
		elevation: 2,
	},
	gambar: { width: "100%", height: 120, marginBottom: 12 },
	judul: {
		fontSize: 13,
		fontWeight: "600",
		marginBottom: 8,
		minHeight: 36,
		color: "#333",
	},
	harga: {
		fontSize: 16,
		fontWeight: "bold",
		color: "#E53935",
		marginBottom: 12,
	},
	tombolKeranjang: {
		backgroundColor: "#007BFF",
		paddingVertical: 8,
		borderRadius: 6,
		alignItems: "center",
	},
	teksKeranjang: { color: "#fff", fontSize: 12, fontWeight: "bold" },
});
