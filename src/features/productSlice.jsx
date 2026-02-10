import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchProducts } from "../services/api";

const initialState = {
  products: [],
  status: 'idle',
};

export const fetchAllProducts = createAsyncThunk(
  'products/fetchAllProducts',
  async () => {
    const products = await fetchProducts();
    return products;
  }
);

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllProducts.pending, (state) => {
        state.status = 'loading';
        state.products = [];
      })
      .addCase(fetchAllProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.products = action.payload;
      })
      .addCase(fetchAllProducts.rejected, (state) => {
        state.status = 'failed';
        state.products = [];
      });
  },
});

export default productSlice.reducer;
