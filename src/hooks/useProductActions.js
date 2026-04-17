import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  addProduct,
  updateProduct,
  deleteProduct,
  setProducts,
  clearProducts,
  setError,
  clearError,
} from '../redux/slices/productSlice';
import {
  saveProductsToStorage,
  getProductsFromStorage,
  clearProductsStorage,
} from '../utils/storageUtils';

export const useProductActions = () => {
  const dispatch = useDispatch();
  const { products } = useSelector((state) => state.products);

  const handleAddProduct = useCallback(
    async (productData) => {
      try {
        dispatch(addProduct(productData));
        const newProduct = {
          id: Date.now().toString(),
          ...productData,
        };
        const updatedProducts = [...products, newProduct];
        await saveProductsToStorage(updatedProducts);
        return { success: true };
      } catch (error) {
        dispatch(setError(error.message));
        return { success: false, error: error.message };
      }
    },
    [dispatch, products]
  );

  const handleUpdateProduct = useCallback(
    async (id, productData) => {
      try {
        dispatch(updateProduct({ id, ...productData }));
        const updatedProducts = products.map((p) =>
          p.id === id ? { ...p, ...productData } : p
        );
        await saveProductsToStorage(updatedProducts);
        return { success: true };
      } catch (error) {
        dispatch(setError(error.message));
        return { success: false, error: error.message };
      }
    },
    [dispatch, products]
  );

  const handleDeleteProduct = useCallback(
    async (id) => {
      try {
        dispatch(deleteProduct(id));
        const updatedProducts = products.filter((p) => p.id !== id);
        await saveProductsToStorage(updatedProducts);
        return { success: true };
      } catch (error) {
        dispatch(setError(error.message));
        return { success: false, error: error.message };
      }
    },
    [dispatch, products]
  );

  const handleLoadProducts = useCallback(async () => {
    try {
      const loadedProducts = await getProductsFromStorage();
      dispatch(setProducts(loadedProducts));
      return { success: true, data: loadedProducts };
    } catch (error) {
      dispatch(setError(error.message));
      return { success: false, error: error.message };
    }
  }, [dispatch]);

  const handleClearProducts = useCallback(async () => {
    try {
      dispatch(clearProducts());
      await clearProductsStorage();
      return { success: true };
    } catch (error) {
      dispatch(setError(error.message));
      return { success: false, error: error.message };
    }
  }, [dispatch]);

  return {
    handleAddProduct,
    handleUpdateProduct,
    handleDeleteProduct,
    handleLoadProducts,
    handleClearProducts,
  };
};

export default useProductActions;
