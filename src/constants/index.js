// Product limits
export const MAX_PRODUCTS = 5;
export const MIN_PRICE = 0;
export const MAX_PRICE = 999999.99;

// Storage keys
export const STORAGE_KEYS = {
  PRODUCTS: '@product_app_products',
  SETTINGS: '@product_app_settings',
};

// Error messages
export const ERRORS = {
  PRODUCT_NAME_REQUIRED: 'Product name is required',
  PRICE_REQUIRED: 'Price is required',
  INVALID_PRICE: 'Price must be a valid number',
  PHOTO_REQUIRED: 'Product photo is required',
  MAX_PRODUCTS_REACHED: `Maximum ${MAX_PRODUCTS} products allowed`,
  FAILED_TO_SAVE: 'Failed to save product. Please try again.',
  FAILED_TO_DELETE: 'Failed to delete product. Please try again.',
  FAILED_TO_LOAD: 'Failed to load products. Please try again.',
};

// Success messages
export const SUCCESS = {
  PRODUCT_ADDED: 'Product added successfully!',
  PRODUCT_UPDATED: 'Product updated successfully!',
  PRODUCT_DELETED: 'Product deleted successfully!',
  PRODUCTS_LOADED: 'Products loaded successfully!',
};

// UI constants
export const SCREEN_NAMES = {
  PRODUCT_LIST: 'ProductList',
  ADD_PRODUCT: 'AddProduct',
};

// Animation timings
export const TIMING = {
  TRANSITION: 300,
  NOTIFICATION: 2000,
  DEBOUNCE: 500,
};
