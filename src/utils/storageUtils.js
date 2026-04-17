import AsyncStorage from '@react-native-async-storage/async-storage';

const PRODUCTS_KEY = '@product_app_products';

export const saveProductsToStorage = async (products) => {
  try {
    await AsyncStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
    return true;
  } catch (error) {
    console.error('Error saving products:', error);
    return false;
  }
};

export const getProductsFromStorage = async () => {
  try {
    const products = await AsyncStorage.getItem(PRODUCTS_KEY);
    return products ? JSON.parse(products) : [];
  } catch (error) {
    console.error('Error loading products:', error);
    return [];
  }
};

export const clearProductsStorage = async () => {
  try {
    await AsyncStorage.removeItem(PRODUCTS_KEY);
    return true;
  } catch (error) {
    console.error('Error clearing products:', error);
    return false;
  }
};
