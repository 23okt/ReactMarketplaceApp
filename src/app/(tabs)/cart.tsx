import {
	addToCart,
	clearCart,
	decreaseQuantity,
	removeFromCart,
} from "@/src/features/cartSlice";
import { checkoutCart } from "@/src/features/orderSlice";
import { RootState } from "@/src/store/store";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
	Alert,
	FlatList,
	Image,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";

export default function Keranjang() {
	const cartItems = useSelector((state: RootState) => state.cart.items);
	const dispatch = useDispatch();
	const router = useRouter();

	const totalPrice = cartItems.reduce(
		(total, item) => total + item.price * item.quantity,
		0,
	);

	const prosesCheckout = () => {
		if (cartItems.length === 0) return;
		dispatch(checkoutCart(cartItems));
		dispatch(clearCart());
		Alert.alert("Sukses!", "Pembayaran berhasil. Barang akan dikirim.");
		router.push("/(tabs)/orders" as any);
	};

	if (cartItems.length === 0) {
		return (
			<View style={styles.tengah}>
				<Ionicons name="cart-outline" size={64} color="#ccc" />
				<Text style={styles.teksKosong}>Keranjangmu masih kosong.</Text>
			</View>
		);
	}

	return (
		<View style={styles.wadah}>
			<FlatList
				data={cartItems}
				keyExtractor={(item) => item.id.toString()}
				renderItem={({ item }) => (
					<View style={styles.kartuKeranjang}>
						<Image
							source={{ uri: item.image }}
							style={styles.gambar}
							resizeMode="contain"
						/>

						<View style={styles.info}>
							<Text style={styles.judul} numberOfLines={2}>
								{item.title}
							</Text>
							<Text style={styles.harga}>${item.price}</Text>

							{/* Tombol Plus Minus */}
							<View style={styles.aksiKuantitas}>
								<TouchableOpacity
									onPress={() => dispatch(decreaseQuantity(item.id))}
									style={styles.tombolBunder}>
									<Text style={styles.teksBunder}>-</Text>
								</TouchableOpacity>
								<Text style={styles.teksKuantitas}>{item.quantity}</Text>
								<TouchableOpacity
									onPress={() => dispatch(addToCart(item))}
									style={styles.tombolBunder}>
									<Text style={styles.teksBunder}>+</Text>
								</TouchableOpacity>
							</View>
						</View>

						{/* Tombol Hapus */}
						<TouchableOpacity
							onPress={() => dispatch(removeFromCart(item.id))}
							style={styles.tombolHapus}>
							<Ionicons name="trash" size={24} color="#E53935" />
						</TouchableOpacity>
					</View>
				)}
			/>

			{/* Footer Total & Checkout */}
			<View style={styles.footer}>
				<View>
					<Text style={styles.teksTotal}>Total Harga</Text>
					<Text style={styles.hargaTotal}>${totalPrice.toFixed(2)}</Text>
				</View>
				<TouchableOpacity
					style={styles.tombolCheckout}
					onPress={prosesCheckout}>
					<Text style={styles.teksCheckout}>Checkout</Text>
				</TouchableOpacity>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	tengah: { flex: 1, justifyContent: "center", alignItems: "center" },
	teksKosong: { marginTop: 16, fontSize: 16, color: "#888" },
	wadah: { flex: 1, backgroundColor: "#f5f5f5" },
	kartuKeranjang: {
		flexDirection: "row",
		backgroundColor: "#fff",
		margin: 8,
		padding: 12,
		borderRadius: 8,
		elevation: 1,
		alignItems: "center",
	},
	gambar: { width: 60, height: 60, marginRight: 12 },
	info: { flex: 1 },
	judul: { fontSize: 14, fontWeight: "600", color: "#333" },
	harga: {
		fontSize: 16,
		fontWeight: "bold",
		color: "#E53935",
		marginVertical: 4,
	},
	aksiKuantitas: { flexDirection: "row", alignItems: "center" },
	tombolBunder: {
		width: 28,
		height: 28,
		borderRadius: 14,
		backgroundColor: "#eee",
		justifyContent: "center",
		alignItems: "center",
	},
	teksBunder: { fontSize: 16, fontWeight: "bold" },
	teksKuantitas: { marginHorizontal: 12, fontSize: 16, fontWeight: "bold" },
	tombolHapus: { padding: 8 },
	footer: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		backgroundColor: "#fff",
		padding: 16,
		borderTopWidth: 1,
		borderColor: "#eee",
	},
	teksTotal: { fontSize: 12, color: "#888" },
	hargaTotal: { fontSize: 20, fontWeight: "bold", color: "#007BFF" },
	tombolCheckout: {
		backgroundColor: "#007BFF",
		paddingHorizontal: 24,
		paddingVertical: 12,
		borderRadius: 8,
	},
	teksCheckout: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});
