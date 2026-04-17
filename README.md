# 📱 Product Upload App

A modern, production-ready React Native mobile application for uploading and managing up to 5 products with photos, names, and prices.

## ✨ Features

- ✅ **Product Management**: Add, edit, and delete products (max 5)
- ✅ **Photo Upload**: Select product images from device gallery
- ✅ **Redux State Management**: Centralized, predictable state management
- ✅ **Local Storage**: Persist products using AsyncStorage
- ✅ **Limit Notifications**: Alert when reaching product limit
- ✅ **Modern UI**: Material Design with React Native Paper
- ✅ **Responsive Design**: Works on all screen sizes
- ✅ **Form Validation**: Robust input validation
- ✅ **Smooth Navigation**: Stack-based navigation
- ✅ **Offline First**: Works without internet connection

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- npm or yarn
- Expo CLI (optional): `npm install -g expo-cli`

### Setup
```bash
# Dependencies are already installed, but if needed:
npm install

# Start development server
npm start
```

### Run on Device
- **Physical Device**: Scan QR code with Expo Go app
- **iOS Simulator**: Press `i` in terminal
- **Android Emulator**: Press `a` in terminal
- **Web Browser**: Press `w` in terminal

## 📖 Documentation

- **[SETUP.md](./SETUP.md)** - Detailed setup and development guide
- **[DOCUMENTATION.md](./DOCUMENTATION.md)** - Full feature documentation

## 🏗️ Project Structure

```
src/
├── redux/              # State management
├── screens/            # Screen components
├── components/         # Reusable components
├── navigation/         # Navigation setup
├── themes/             # Design system
├── constants/          # App constants
├── utils/              # Utility functions
└── hooks/              # Custom hooks
```

## 🎨 Design System

- **Primary Color**: Indigo (#6366F1)
- **Secondary Color**: Violet (#7C3AED)
- **UI Framework**: React Native Paper
- **Responsive**: Flexbox-based adaptive layouts

## 🧠 State Management

Redux with Redux Toolkit for:
- Product CRUD operations
- Limit tracking
- Error handling
- Loading states

## 💾 Data Persistence

- AsyncStorage for local persistence
- Automatic save on each action
- Load on app startup
- Survives app restarts

## 🎯 How to Use

### Add Product
1. Tap **+** button
2. Select photo
3. Enter name & price
4. Tap "Add Product"

### Edit Product
1. Tap **pencil** icon
2. Modify details
3. Tap "Update Product"

### Delete Product
1. Tap **delete** icon or edit and tap "Delete Product"

## 📱 Supported Platforms

- ✅ iOS (iPhone, iPad)
- ✅ Android (Phone, Tablet)
- ✅ Web (Browser)

## 🔧 Tech Stack

- **React Native** - Mobile framework
- **Expo** - Development platform
- **Redux Toolkit** - State management
- **React Navigation** - Navigation
- **React Native Paper** - UI components
- **AsyncStorage** - Local persistence
- **Image Picker** - Photo selection

## 📝 Available Scripts

```bash
npm start              # Start dev server
npm run android        # Build for Android
npm run ios            # Build for iOS
npm run web            # Build for web
npm run lint           # Run linter
```

## 🐛 Troubleshooting

**App won't start?**
```bash
npm start --clear
```

**Permissions issues?**
- Grant camera/photo permissions in device settings
- Restart app

**Data not persisting?**
- Check device storage space
- Clear cache and restart

## 📄 License

MIT License - Feel free to use this project as a template

## 👨‍💻 Creating Your Own

This app is built with production-ready code. Feel free to:
- Customize colors and branding
- Add more features
- Extend the Redux store
- Add backend integration

## 📚 Learning Resources

- [Expo Docs](https://docs.expo.dev)
- [React Native Docs](https://reactnative.dev)
- [Redux Docs](https://redux.js.org)
- [React Navigation](https://reactnavigation.org)

---

**Happy coding! 🎉**

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
