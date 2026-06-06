import { RootState } from "@/src/store/store";
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { useSelector } from "react-redux";

export default function TabLayout() {
	const cartItems = useSelector((state: RootState) => state.cart.items);
	const totalCart = cartItems.reduce((total, item) => total + item.quantity, 0);

	return (
		<Tabs screenOptions={{ tabBarActiveTintColor: "#007BFF" }}>
			<Tabs.Screen
				name="index"
				options={{
					title: "Beranda",
					tabBarIcon: ({ color }) => (
						<Ionicons name="home" size={24} color={color} />
					),
				}}
			/>
			<Tabs.Screen
				name="cart"
				options={{
					title: "Keranjang",
					tabBarIcon: ({ color }) => (
						<Ionicons name="cart" size={24} color={color} />
					),
					// Ini untuk memunculkan angka notifikasi merah di icon!
					tabBarBadge: totalCart > 0 ? totalCart : undefined,
				}}
			/>
			<Tabs.Screen
				name="orders"
				options={{
					title: "Riwayat",
					tabBarIcon: ({ color }) => (
						<Ionicons name="receipt" size={24} color={color} />
					),
				}}
			/>
		</Tabs>
	);
}
