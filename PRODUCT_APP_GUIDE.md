# Product Upload App 🛍️

A modern, responsive React Native mobile application that allows users to upload and manage up to 5 products with detailed information including name, photo, and price.

## 🎯 Features

✅ **Product Management**
- Upload up to 5 products with name, photo, and price
- Edit and delete products easily
- Real-time product count tracking
- Clean, intuitive user interface

✅ **Image Management**
- Built-in image picker from device library
- Image preview before uploading
- Optimized image handling with expo-image-picker

✅ **Smart Notifications**
- Automatic notification when product limit is reached
- Smooth animations and dismissible notifications
- User-friendly alert system

✅ **State Management**
- Redux Toolkit for predictable state management
- Centralized product store
- Type-safe reducers and selectors

✅ **Responsive Design**
- Works seamlessly on iOS and Android
- Tablet-optimized layouts
- Smooth keyboard handling
- Accessible UI components

✅ **Product Statistics**
- Visual progress tracking
- Remaining slots counter
- Color-coded progress indicators

## 📱 Tech Stack

- **Framework**: React Native with Expo
- **Navigation**: Expo Router with bottom tabs
- **State Management**: Redux Toolkit + React-Redux
- **Image Management**: expo-image-picker
- **UI**: React Native StyleSheet with custom components
- **Language**: TypeScript
- **Development**: Expo CLI

## 📂 Project Structure

```
ProductUploadApp/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx          # Tab navigation layout
│   │   ├── index.tsx            # Home screen
│   │   ├── explore.tsx          # Explore screen
│   │   └── products.tsx         # Products management screen ⭐
│   ├── _layout.tsx              # Root layout with Redux Provider
│   └── modal.tsx                # Modal screen
├── components/
│   ├── product-form.tsx         # Product input form with image picker
│   ├── product-list.tsx         # Product list display
│   ├── product-stats.tsx        # Statistics and progress tracker
│   ├── notification.tsx         # Notification component
│   └── ... (other components)
├── store/
│   ├── index.ts                 # Redux store configuration
│   └── productSlice.ts          # Product reducer and actions
├── hooks/
│   ├── use-app-redux.ts         # Typed Redux hooks
│   └── ... (other hooks)
├── constants/
│   └── theme.ts                 # Theme colors and styles
├── package.json                 # Dependencies
├── app.json                      # Expo configuration
├── tsconfig.json                # TypeScript configuration
└── README.md                     # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Expo CLI: `npm install -g expo-cli`

### Installation

1. **Navigate to project directory**
   ```bash
   cd ProductUploadApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on your device**
   - **iOS**: Press `i` or scan QR code with Camera app
   - **Android**: Press `a` or scan QR code with Expo app
   - **Web**: Press `w` to open in browser

### Available Scripts

```bash
npm start              # Start Expo development server
npm run android        # Start on Android emulator/device
npm run ios            # Start on iOS simulator/device
npm run web            # Start web version
npm run lint           # Run ESLint
npm run reset-project  # Reset project to initial state
```

## 🎮 Usage Guide

### Adding a Product

1. Navigate to the **Products** tab (icon)
2. View your product statistics at the top
3. Select an image by tapping the image picker area
4. Enter product name (required)
5. Enter product price (required, must be > 0)
6. Tap **"✓ Add Product"** button
7. Product appears instantly in your list

### Managing Products

- **View All Products**: Scroll through the product list with details
- **Delete Product**: Tap the trash button on any product card
- **Product Count**: Shows current count and remaining slots (X/5)
- **Progress Tracking**: Visual indicator showing how many products you've added

### Limit Notification

When you add your 5th product:
- Notification appears at the top with celebration emoji
- Form becomes disabled
- Button changes to "⚠️ Limit Reached"
- Delete a product to add more

## 🏗️ Component Architecture

### ProductForm Component
- Image picker with live preview
- Form validation (name, price, image required)
- Error handling and user feedback
- Disabled state when limit reached
- Clean, accessible input fields

### ProductList Component
- FlatList for efficient rendering
- Product cards with image thumbnails
- Price display and date tracking
- Delete functionality with confirmation dialog
- Empty state handling

### ProductStats Component
- Real-time product count
- Remaining slots counter
- Color-coded progress bar (green → yellow → red)
- Responsive layout

### Notification Component
- Spring animations
- Auto-dismiss after 6 seconds
- Manual dismissal option
- Type variants (success, warning, error, info)

## 💾 Redux State Structure

```typescript
{
  products: {
    products: Product[],           // Array of products
    limitReached: boolean,          // Is limit reached?
    totalCount: number              // Count of products
  }
}

// Product Type
interface Product {
  id: string;                       // Unique ID (timestamp)
  name: string;                     // Product name
  price: number;                    // Product price
  image: string;                    // Image URI
  timestamp: number;                // Creation time
}
```

## 🎨 Design Features

**Modern UI Elements:**
- Clean white and blue color scheme (#0066cc primary)
- Smooth shadows and elevation effects
- Rounded corners (12-16px border radius)
- Consistent spacing and padding
- Responsive typography
- Touch-friendly button sizes (44x44px minimum)

**Animations:**
- Spring animations for notifications
- Smooth transitions and micro-interactions
- Native driver optimizations
- Haptic feedback integration

**Accessibility:**
- Large touch targets (minimum 44x44px)
- Clear color contrast ratios
- Readable font sizes (14px minimum)
- Semantic component structure

## 📦 Dependencies

### Core
- `react`: UI library
- `react-native`: Mobile framework
- `expo`: Development platform

### State Management
- `@reduxjs/toolkit`: Redux utilities and best practices
- `react-redux`: React bindings for Redux
- `redux`: Predictable state management

### Key Libraries
- `expo-image-picker`: Native image selection
- `expo-router`: File-based routing
- `@react-navigation/*`: Navigation components
- `expo-haptics`: Haptic feedback
- `react-native-reanimated`: Advanced animations

## 🔒 Features Implementation Details

### Limit Reached Detection
- Redux automatically tracks when limit is reached
- `clearLimitReachedNotification` resets the flag after dismissal
- Selector `selectIsLimitReached` provides live limit state
- Form automatically disables at 5 products

### Image Handling
- Uses `expo-image-picker` for native file operations
- Supports both photo library and camera source
- Image preview before final submission
- Optimized compression (quality: 0.8, aspect 4:3)

### Form Validation
- Real-time error display below fields
- Required field validation (name, price, image)
- Price validation (must be numeric > 0)
- Image selection enforced
- Clear, helpful error messages

### Notification System
- Listens to Redux state changes
- Auto-dismissal with 6-second timeout
- Manual dismissal with close button
- Spring animation for smooth entry/exit
- Type-based styling (success/warning/error/info)

## 💡 Best Practices Implemented

✅ **Type Safety**: Full TypeScript coverage
✅ **Redux Pattern**: Slice-based reducers, selectors
✅ **Custom Hooks**: Typed Redux hooks for components
✅ **Component Design**: Composition, reusability, single responsibility
✅ **Error Handling**: Validation, error states, user feedback
✅ **Accessibility**: WCAG guidelines, semantic structure
✅ **Performance**: Memoization, efficient rendering, optimized animations
✅ **Clean Architecture**: Organized folder structure, clear separation of concerns

## 🛠️ Development Tips

### Debugging Redux State
- Install Redux DevTools Browser Extension
- Use React Native Debugger
- Check console for detailed error messages
- Monitor state changes in real-time

### Testing the App
1. Add 5 products to trigger limit notification
2. Verify form becomes disabled
3. Delete a product to enable form again
4. Verify all CRUD operations work smoothly
5. Test on both iOS and Android simulators

### Performance Profiling
- Use Expo's built-in performance monitoring
- Check FlatList rendering optimization
- Monitor memory usage during image operations
- Profile Animation frames

## 📱 Responsive Breakpoints

- **Mobile**: 360px - 600px (phones)
- **Tablet**: 600px - 1200px (tablets)
- **Desktop Web**: 1200px+ (web browsers)

All components automatically adapt to screen size using flex layouts and dynamic sizing.

## 🚨 Troubleshooting

### Image picker not working
- Ensure permissions are granted in device settings
- Verify `expo-image-picker` module is installed
- Check that camera/gallery permissions are enabled

### Redux state not updating
- Verify Redux Provider wraps entire app in `_layout.tsx`
- Check Redux DevTools for action dispatch logs
- Ensure reducers are properly connected

### Form submission disabled unexpectedly
- Check Redux state via DevTools
- Verify product count (should enable at < 5)
- Try deleting a product and retrying

### Notification not appearing
- Ensure component renders within SafeAreaView
- Check notification visibility state
- Verify auto-dismiss timeout hasn't immediately dismissed

### Build/compilation errors
- Clear cache: `npm start -- --clear`
- Reinstall dependencies: `rm -rf node_modules && npm install`
- Check TypeScript errors: `npx tsc --noEmit`

## 🎓 Learning Resources

- [Expo Documentation](https://docs.expo.dev)
- [Redux Toolkit Guide](https://redux-toolkit.js.org)
- [React Native Docs](https://reactnative.dev/docs/getting-started)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

## 📄 License

MIT

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

## 📧 Support

For issues or questions:
1. Check the Troubleshooting section
2. Review Redux state using DevTools
3. Check console for error messages
4. Open an issue in the repository

---

**Built with ❤️ using React Native, Expo, and Redux**

*Last Updated: April 17, 2026*
