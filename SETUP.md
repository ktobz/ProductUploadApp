# 🚀 Quick Start Guide

## Setup Instructions

### Step 1: Verify Installation ✅
The project dependencies are already installed. To verify:
```bash
npm list @reduxjs/toolkit react-native-paper expo-image-picker
```

### Step 2: Start Development Server
```bash
npm start
```

This will start the Expo CLI development server and display a QR code.

### Step 3: Run on Device/Emulator

**Option A: Physical Device**
1. Install Expo Go from App Store (iOS) or Play Store (Android)
2. Open Expo Go
3. Scan the QR code from terminal
4. App loads on your device

**Option B: iOS Simulator**
```bash
npm run ios
# OR
npm start
# Then press 'i' in terminal
```

**Option C: Android Emulator**
```bash
npm run android
# OR
npm start
# Then press 'a' in terminal
```

**Option D: Web Browser**
```bash
npm run web
# OR
npm start
# Then press 'w' in terminal
```

## Project Structure Explained

```
ProductUploadApp/
├── App.js                          # Main entry point
├── src/
│   ├── redux/                      # State management
│   │   ├── slices/
│   │   │   └── productSlice.js    # Product state & actions
│   │   └── store.js               # Redux store config
│   │
│   ├── screens/                    # Screen components
│   │   ├── ProductListScreen.js   # Home/list screen
│   │   └── AddProductScreen.js    # Add/edit screen
│   │
│   ├── components/                 # Reusable components
│   │   ├── ProductCard.js         # Product display
│   │   └── ProductForm.js         # Form for add/edit
│   │
│   ├── navigation/                 # Navigation setup
│   │   └── RootNavigator.js       # Stack navigator
│   │
│   ├── themes/                     # Design system
│   │   └── theme.js               # Colors, spacing, etc.
│   │
│   ├── constants/                  # App constants
│   │   └── index.js               # Reusable constants
│   │
│   └── utils/                      # Utility functions
│       └── storageUtils.js        # AsyncStorage helpers
│
├── app.json                        # Expo configuration
├── package.json                    # Dependencies
└── DOCUMENTATION.md               # Full documentation
```

## Key Features Overview

### 🎯 Product Management
- Add up to 5 products
- Edit product details
- Delete products
- Upload photos from device

### 💾 Data Persistence
- Products saved to device storage
- Automatic loading on app start
- Survives app restarts

### 🎨 Modern UI
- Material Design components
- Smooth animations
- Responsive layouts
- Touch-optimized elements

### 🧠 State Management
- Redux for centralized state
- Redux Toolkit for cleaner code
- AsyncStorage for persistence
- Automatic error handling

## Development Tips

### Hot Reload
The app auto-reloads when you save files. To reload manually:
- Press `r` in terminal
- Or shake device (Android) / Cmd+Ctrl+Z (iOS)

### Clear Cache
If you encounter issues:
```bash
npm start --clear
```

### Debug Redux State
Redux state is logged to console. Use React Native debugger for deeper debugging.

### Test Image Picker
Make sure you have permission to access photos:
- iOS: Settings > ProductUploadApp > Photos
- Android: Permissions are requested at runtime

## Common Workflows

### Adding a Product
1. Tap + button
2. Select photo
3. Enter name and price
4. Tap "Add Product"
5. View in list

### Editing a Product
1. Tap pencil icon on product
2. Modify details
3. Tap "Update Product"

### Deleting a Product
1. Tap delete icon on product
2. Confirm deletion
3. Or edit product and tap "Delete Product"

## Performance Tips

### Optimize Images
- Use compressed images (under 1MB)
- Keep square aspect ratio (1:1)
- Remove metadata for smaller files

### Manage Products
- Delete unused products to save storage
- Contacts limit is 5 products for performance

### Device Storage
- Ensure device has at least 50MB free space
- Clear app cache if having issues

## Troubleshooting

### App Won't Start
```bash
# Clear cache and restart
npm start --clear

# If that doesn't work
rm -rf node_modules
npm install
npm start
```

### Image Not Displaying
- Grant permissions on device
- Try selecting a different image
- Restart app

### Redux Errors
- Check Redux state with console logs
- Verify product structure matches schema
- Clear AsyncStorage if corrupted: `await AsyncStorage.clear()`

### Performance Issues
- Delete unused products
- Restart development server
- Clear device storage

## Next Steps

1. ✅ Run the app on your device
2. ✅ Add some test products
3. ✅ Test edit and delete functions
4. ✅ Verify persistence (restart app)
5. ✅ Explore the code and understand structure
6. ✅ Customize colors and branding
7. ✅ Deploy to iOS/Android App Stores

## Building for Deployment

### iOS App Store
```bash
npm install -g eas-cli
eas build --platform ios
```

### Android Play Store
```bash
npm install -g eas-cli
eas build --platform android
```

## Support & Resources

- [Expo Documentation](https://docs.expo.dev)
- [React Native Paper](https://callstack.github.io/react-native-paper)
- [Redux Documentation](https://redux.js.org)
- [React Navigation](https://reactnavigation.org)

---

**Ready to build? Let's go! 🎉**
