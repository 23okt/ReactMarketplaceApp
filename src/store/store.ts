import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/cartSlice";
import orderReducer from "../features/orderSlice";
import productReducer from "../features/productSlices";

export const store = configureStore({
	reducer: {
		products: productReducer,
		cart: cartReducer,
		orders: orderReducer,
	},
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
