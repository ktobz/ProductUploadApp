import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  timestamp: number;
}

interface ProductState {
  products: Product[];
  limitReached: boolean;
  totalCount: number;
}

const PRODUCT_LIMIT = 5;

const initialState: ProductState = {
  products: [],
  limitReached: false,
  totalCount: 0,
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    addProduct: (state, action: PayloadAction<Omit<Product, 'id' | 'timestamp'>>) => {
      if (state.products.length < PRODUCT_LIMIT) {
        const newProduct: Product = {
          ...action.payload,
          id: Date.now().toString(),
          timestamp: Date.now(),
        };
        state.products.push(newProduct);
        state.totalCount = state.products.length;
        state.limitReached = state.products.length >= PRODUCT_LIMIT;
      }
    },
    removeProduct: (state, action: PayloadAction<string>) => {
      state.products = state.products.filter(product => product.id !== action.payload);
      state.totalCount = state.products.length;
      state.limitReached = state.products.length >= PRODUCT_LIMIT;
    },
    updateProduct: (state, action: PayloadAction<Product>) => {
      const index = state.products.findIndex(p => p.id === action.payload.id);
      if (index !== -1) {
        state.products[index] = action.payload;
      }
    },
    resetProducts: (state) => {
      state.products = [];
      state.limitReached = false;
      state.totalCount = 0;
    },
    clearLimitReachedNotification: (state) => {
      state.limitReached = false;
    },
  },
});

export const { addProduct, removeProduct, updateProduct, resetProducts, clearLimitReachedNotification } =
  productSlice.actions;

export const selectProducts = (state: { products: ProductState }) => state.products.products;
export const selectProductCount = (state: { products: ProductState }) => state.products.totalCount;
export const selectIsLimitReached = (state: { products: ProductState }) => state.products.limitReached;
export const selectRemainingSlots = (state: { products: ProductState }) =>
  PRODUCT_LIMIT - state.products.totalCount;

export default productSlice.reducer;
