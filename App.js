import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Provider } from 'react-redux';
import 'react-native-gesture-handler';
import store from './src/redux/store';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  useEffect(() => {
    // Initialize app
    StatusBar.setBarStyle('dark-content');
  }, []);

  return (
    <Provider store={store}>
      <RootNavigator />
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
    </Provider>
  );
}
