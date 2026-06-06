import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { CartItem } from "./cartSlice";

interface OrderState {
	history: CartItem[][];
}

const initialState: OrderState = { history: [] };

const orderSlice = createSlice({
	name: "orders",
	initialState,
	reducers: {
		checkoutCart: (state, action: PayloadAction<CartItem[]>) => {
			state.history.unshift(action.payload);
		},
	},
});

export const { checkoutCart } = orderSlice.actions;
export default orderSlice.reducer;
