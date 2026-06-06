import { Stack } from "expo-router";
import { Provider } from "react-redux";
import { store } from "../store/store";

export default function LayoutUtama() {
	return (
		<Provider store={store}>
			<Stack>
				<Stack.Screen name="(tabs)" options={{ headerShown: false }} />
				<Stack.Screen
					name="detail/detail"
					options={{ title: "Detail Produk" }}
				/>
			</Stack>
		</Provider>
	);
}
