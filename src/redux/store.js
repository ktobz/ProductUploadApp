import { configureStore } from '@reduxjs/toolkit';
import productReducer from './slices/productSlice';

export const store = configureStore({
  reducer: {
    products: productReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these props as they may contain non-serializable values
        warnAfter: 128,
      },
    }),
  devTools: process.env.NODE_ENV !== 'production',
});

export default store;
