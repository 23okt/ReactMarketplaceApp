import { RootState } from "@/src/store/store";
import { Ionicons } from "@expo/vector-icons";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { useSelector } from "react-redux";

export default function RiwayatOrder() {
	const history = useSelector((state: RootState) => state.orders.history);

	if (history.length === 0) {
		return (
			<View style={styles.tengah}>
				<Ionicons name="receipt-outline" size={64} color="#ccc" />
				<Text style={styles.teksKosong}>Belum ada riwayat transaksi.</Text>
			</View>
		);
	}

	return (
		<View style={styles.wadah}>
			<FlatList
				data={history}
				keyExtractor={(item, index) => index.toString()}
				renderItem={({ item, index }) => {
					const totalTransaksi = item.reduce(
						(sum, barang) => sum + barang.price * barang.quantity,
						0,
					);

					return (
						<View style={styles.kartuRiwayat}>
							<View style={styles.headerCard}>
								<Text style={styles.teksOrder}>
									Pesanan #{history.length - index}
								</Text>
								<Text style={styles.teksSukses}>Selesai</Text>
							</View>
							{item.map((barang) => (
								<Text key={barang.id} style={styles.teksBarang}>
									• {barang.quantity}x {barang.title.substring(0, 30)}...
								</Text>
							))}
							<View style={styles.garis} />
							<Text style={styles.teksTotal}>
								Total: ${totalTransaksi.toFixed(2)}
							</Text>
						</View>
					);
				}}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	tengah: { flex: 1, justifyContent: "center", alignItems: "center" },
	teksKosong: { marginTop: 16, fontSize: 16, color: "#888" },
	wadah: { flex: 1, backgroundColor: "#f5f5f5", padding: 12 },
	kartuRiwayat: {
		backgroundColor: "#fff",
		padding: 16,
		borderRadius: 8,
		marginBottom: 12,
		elevation: 2,
	},
	headerCard: {
		flexDirection: "row",
		justifyContent: "space-between",
		marginBottom: 8,
	},
	teksOrder: { fontWeight: "bold", fontSize: 16 },
	teksSukses: { color: "#28a745", fontWeight: "bold" },
	teksBarang: { color: "#555", fontSize: 14, marginVertical: 2 },
	garis: { height: 1, backgroundColor: "#eee", marginVertical: 8 },
	teksTotal: {
		fontWeight: "bold",
		fontSize: 16,
		textAlign: "right",
		color: "#007BFF",
	},
});
