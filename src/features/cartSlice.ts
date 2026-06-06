import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Product } from "./productSlices";

export interface CartItem extends Product {
	quantity: number;
}

interface CartState {
	items: CartItem[];
}

const initialState: CartState = {
	items: [],
};

const cartSlice = createSlice({
	name: "cart",
	initialState,
	reducers: {
		addToCart: (state, action: PayloadAction<Product>) => {
			const existingItem = state.items.find(
				(item) => item.id === action.payload.id,
			);
			if (existingItem) {
				existingItem.quantity += 1;
			} else {
				state.items.push({ ...action.payload, quantity: 1 });
			}
		},
		decreaseQuantity: (state, action: PayloadAction<number>) => {
			const existing = state.items.find((i) => i.id === action.payload);
			if (existing && existing.quantity > 1) {
				existing.quantity -= 1;
			}
		},
		removeFromCart: (state, action: PayloadAction<number>) => {
			state.items = state.items.filter((i) => i.id !== action.payload);
		},
		clearCart: (state) => {
			state.items = []; // Kosongkan keranjang setelah checkout
		},
	},
});

export const { addToCart, decreaseQuantity, removeFromCart, clearCart } =
	cartSlice.actions;
export default cartSlice.reducer;
