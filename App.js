import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Provider } from 'react-redux';
import { PaperProvider } from 'react-native-paper';
import 'react-native-gesture-handler';
import store from './src/redux/store';
import { theme } from './src/themes/theme';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  useEffect(() => {
    // Initialize app
    StatusBar.setBarStyle('dark-content');
  }, []);

  return (
    <Provider store={store}>
      <PaperProvider theme={theme}>
        <RootNavigator />
        <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      </PaperProvider>
    </Provider>
  );
}
