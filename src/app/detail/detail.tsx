import { useLocalSearchParams } from "expo-router";
import {
	Image,
	ScrollView,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
} from "react-native";
import { useSelector } from "react-redux";
import { RootState } from "../../src/store/store";

export default function DetailProduk() {
	// Mengambil ID dari URL
	const { id } = useLocalSearchParams();

	// Mencari data produk dari Redux Store berdasarkan ID
	const product = useSelector((state: RootState) =>
		state.products.items.find((item) => item.id.toString() === id),
	);

	if (!product) {
		return (
			<View style={styles.tengah}>
				<Text>Produk tidak ditemukan.</Text>
			</View>
		);
	}

	const prosesBeliLangsung = () => {
		alert(`Mengarahkan ke pembayaran untuk: ${product.title}`);
	};

	return (
		<ScrollView style={styles.wadah}>
			<Image
				source={{ uri: product.image }}
				style={styles.gambarBesar}
				resizeMode="contain"
			/>
			<View style={styles.konten}>
				<Text style={styles.kategori}>{product.category}</Text>
				<Text style={styles.judul}>{product.title}</Text>
				<Text style={styles.harga}>${product.price}</Text>
				<Text style={styles.deskripsi}>{product.description}</Text>

				<TouchableOpacity
					style={styles.tombolBeli}
					onPress={prosesBeliLangsung}>
					<Text style={styles.teksTombol}>Langsung Beli</Text>
				</TouchableOpacity>
			</View>
		</ScrollView>
	);
}

const styles = StyleSheet.create({
	tengah: { flex: 1, justifyContent: "center", alignItems: "center" },
	wadah: { flex: 1, backgroundColor: "#fff" },
	gambarBesar: {
		width: "100%",
		height: 300,
		backgroundColor: "#f9f9f9",
		padding: 20,
	},
	konten: { padding: 20 },
	kategori: {
		fontSize: 12,
		color: "#888",
		textTransform: "uppercase",
		marginBottom: 8,
	},
	judul: { fontSize: 20, fontWeight: "bold", marginBottom: 12, color: "#333" },
	harga: {
		fontSize: 24,
		fontWeight: "900",
		color: "#E53935",
		marginBottom: 20,
	},
	deskripsi: { fontSize: 14, color: "#555", lineHeight: 22, marginBottom: 30 },
	tombolBeli: {
		backgroundColor: "#FF9800",
		padding: 16,
		borderRadius: 8,
		alignItems: "center",
	},
	teksTombol: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});
