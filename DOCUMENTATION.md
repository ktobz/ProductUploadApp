# 📱 Product Upload App

A modern React Native mobile application that allows users to upload up to 5 products with photos, names, and prices. Features include Redux state management, local storage persistence, and a beautiful Material Design UI.

## ✨ Features

- ✅ **Upload Products**: Add up to 5 products with photos, names, and prices
- ✅ **Image Picker**: Select product photos from device gallery
- ✅ **Product Management**: Edit and delete products easily
- ✅ **Limit Notifications**: Get alerts when you reach 5 products
- ✅ **Local Storage**: Persist products using AsyncStorage
- ✅ **Redux State Management**: Centralized and predictable state
- ✅ **Modern UI**: React Native Paper for Material Design components
- ✅ **Responsive Design**: Works seamlessly on all screen sizes
- ✅ **Form Validation**: Built-in validation for all inputs
- ✅ **Navigation**: Smooth stack navigation with React Navigation

## 🏗️ Project Structure

```
src/
├── redux/
│   ├── slices/
│   │   └── productSlice.js         # Redux product state and actions
│   └── store.js                    # Redux store configuration
├── screens/
│   ├── ProductListScreen.js        # Main products list view
│   └── AddProductScreen.js         # Add/edit product screen
├── components/
│   ├── ProductCard.js              # Product card component
│   └── ProductForm.js              # Reusable form component
├── navigation/
│   └── RootNavigator.js            # Navigation setup
├── themes/
│   └── theme.js                    # Design tokens and colors
└── utils/
    └── storageUtils.js             # AsyncStorage utilities
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI: `npm install -g expo-cli`
- A physical device or emulator (iOS Simulator/Android Emulator)

### Installation

1. **Navigate to project directory**
   ```bash
   cd ProductUploadApp
   ```

2. **Install dependencies** (already done)
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on device/emulator**
   - **iOS**: Press `i` in terminal
   - **Android**: Press `a` in terminal
   - **Web**: Press `w` in terminal

## 📋 Usage

### Adding a Product
1. Tap the **+** FAB button on the home screen
2. Select a photo from your gallery
3. Enter product name
4. Enter product price
5. Tap "Add Product"

### Editing a Product
1. On the home screen, tap the **pencil** icon on any product
2. Modify the details
3. Tap "Update Product"

### Deleting a Product
1. On the home screen, tap the **delete** icon on any product
2. Confirm deletion
3. Or edit a product and tap "Delete Product" at the bottom

### Product Limit
- Maximum 5 products allowed
- When limit is reached, FAB turns red with "Limit Reached" text
- Delete one product to add another
- Alert notification shows when limit is reached

## 🎨 Design System

### Colors
- **Primary**: `#6366F1` (Indigo)
- **Secondary**: `#7C3AED` (Violet)
- **Tertiary**: `#EC4899` (Pink)
- **Success**: `#10B981` (Emerald)
- **Error**: `#EF4444` (Red)
- **Warning**: `#F59E0B` (Amber)

### Typography
- **Headers**: 18px bold
- **Titles**: 16px semi-bold
- **Body**: 14px regular
- **Labels**: 12px medium

### Spacing
- **xs**: 4px
- **sm**: 8px
- **md**: 12px
- **lg**: 16px
- **xl**: 24px
- **xxl**: 32px

## 🔧 Dependencies

### Core
- **react-native**: Mobile app framework
- **expo**: Development platform
- **react-navigation**: Navigation library

### State Management
- **redux**: State container
- **react-redux**: Redux binding for React
- **@reduxjs/toolkit**: Redux tools

### UI/Components
- **react-native-paper**: Material Design components
- **react-native-gesture-handler**: Gesture handling

### Features
- **expo-image-picker**: Image selection
- **@react-native-async-storage/async-storage**: Local storage

## 📝 Redux Store Structure

```javascript
{
  products: {
    products: [
      {
        id: "1713426000000",
        name: "Product Name",
        price: 99.99,
        photo: "file:///path/to/image.jpg"
      }
    ],
    isLimitReached: false,
    loading: false,
    error: null
  }
}
```

## 🎯 Key Functions

### Product Actions
- `addProduct(productData)` - Add new product
- `updateProduct({ id, ...updates })` - Update product
- `deleteProduct(productId)` - Delete product
- `setProducts(products)` - Set all products
- `clearProducts()` - Clear all products

### Storage Functions
- `saveProductsToStorage(products)` - Save to AsyncStorage
- `getProductsFromStorage()` - Load from AsyncStorage
- `clearProductsStorage()` - Clear AsyncStorage

## 💾 Data Persistence

Products are automatically saved to device storage using AsyncStorage:
- Saves after each product add/update/delete
- Loads on app startup
- Survives app restarts and updates

## 📱 Responsive Design

- **Flexbox layouts** for all screen sizes
- **Relative positioning** for adaptability
- **Responsive typography** scaling
- **Touch-friendly** UI elements (min 48px height)
- **Safe area** handling for notches and home indicators

## 🐛 Troubleshooting

**App won't start?**
- Clear cache: `expo start --clear`
- Reinstall dependencies: `rm -rf node_modules && npm install`

**Images not showing?**
- Grant camera roll permissions on device
- Try selecting image again

**Products not saving?**
- Check AsyncStorage permissions
- Verify device has enough storage

**Navigation not working?**
- Reload app: `r` in terminal
- Clear navigation state: `npm start --clear`

## 🔐 Permissions

### iOS
- `NSPhotoLibraryUsageDescription`
- `NSCameraUsageDescription`

### Android
- `READ_EXTERNAL_STORAGE`
- `WRITE_EXTERNAL_STORAGE`
- `CAMERA`

These are configured in `app.json`

## 🚀 Building for Production

### iOS
```bash
expo build:ios
```

### Android
```bash
expo build:android
```

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created as a modern React Native production app with best practices.

---

**Happy coding! 🎉**
