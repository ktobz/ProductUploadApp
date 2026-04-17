import { createSlice } from '@reduxjs/toolkit';
import { MAX_PRODUCTS } from '../../constants';

const initialState = {
  products: [],
  isLimitReached: false,
  loading: false,
  error: null,
};

export const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    // Add a new product
    addProduct: (state, action) => {
      if (state.products.length < MAX_PRODUCTS) {
        state.products.push({
          id: Date.now().toString(),
          ...action.payload,
        });
        state.isLimitReached = state.products.length >= MAX_PRODUCTS;
        state.error = null;
      } else {
        state.error = `Maximum ${MAX_PRODUCTS} products allowed`;
        state.isLimitReached = true;
      }
    },

    // Update existing product
    updateProduct: (state, action) => {
      const index = state.products.findIndex(
        (p) => p.id === action.payload.id
      );
      if (index !== -1) {
        state.products[index] = { ...state.products[index], ...action.payload };
        state.error = null;
      }
    },

    // Remove a product
    deleteProduct: (state, action) => {
      state.products = state.products.filter((p) => p.id !== action.payload);
      state.isLimitReached = state.products.length >= MAX_PRODUCTS;
      state.error = null;
    },

    // Set all products (for loading from storage)
    setProducts: (state, action) => {
      state.products = action.payload;
      state.isLimitReached = state.products.length >= MAX_PRODUCTS;
    },

    // Clear all products
    clearProducts: (state) => {
      state.products = [];
      state.isLimitReached = false;
      state.error = null;
    },

    // Set loading state
    setLoading: (state, action) => {
      state.loading = action.payload;
    },

    // Set error
    setError: (state, action) => {
      state.error = action.payload;
    },

    // Clear error
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  addProduct,
  updateProduct,
  deleteProduct,
  setProducts,
  clearProducts,
  setLoading,
  setError,
  clearError,
} = productSlice.actions;

export default productSlice.reducer;
