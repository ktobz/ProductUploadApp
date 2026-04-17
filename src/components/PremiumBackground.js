import React from 'react';
import { ImageBackground, StyleSheet, View } from 'react-native';
import { appColors } from '../themes/theme';

const PremiumBackground = ({ children, style }) => {
  // Using a premium gradient background that simulates an expensive wallpaper
  const premiumWallpaper =
    'https://images.unsplash.com/photo-1557672172-298e090d0f80?w=1200&h=2400&fit=crop&q=80';

  return (
    <View style={[styles.container, style]}>
      <ImageBackground
        source={{ uri: premiumWallpaper }}
        style={styles.background}
        resizeMode="cover"
      >
        {/* Dark overlay for better text readability */}
        <View style={styles.overlay} />

        {/* Content */}
        <View style={styles.content}>{children}</View>
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: appColors.background,
  },
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  content: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
});

export default PremiumBackground;
