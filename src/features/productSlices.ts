import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { ReactNode } from "react";

export interface Product {
	category: ReactNode;
	id: number;
	title: string;
	price: number;
	description: string;
	image: string;
}

interface ProductState {
	items: Product[];
	loading: boolean;
	error: string | null;
}

const initialState: ProductState = {
	items: [],
	loading: false,
	error: null,
};

export const fetchProducts = createAsyncThunk(
	"product/fetchProducts",
	async () => {
		const response = await axios.get("https://fakestoreapi.com/products");
		return response.data as Product[];
	},
);

const productSlice = createSlice({
	name: "products",
	initialState,
	reducers: {},
	extraReducers: (builder) => {
		builder
			.addCase(fetchProducts.pending, (state) => {
				state.loading = true;
				state.error = null;
			})

			.addCase(fetchProducts.fulfilled, (state, action) => {
				state.loading = false;
				state.items = action.payload;
			})

			.addCase(fetchProducts.rejected, (state, action) => {
				state.loading = false;
				state.error = action.error.message || "Failed to fetch products";
			});
	},
});

export default productSlice.reducer;
