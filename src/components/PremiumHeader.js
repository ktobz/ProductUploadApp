import React from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Text, IconButton } from 'react-native-paper';
import { appColors } from '../themes/theme';

const PremiumHeader = ({
  title = 'My Products',
  productCount = 0,
  maxProducts = 5,
  onAddPress,
  showStats = true,
}) => {
  const insets = useSafeAreaInsets();
  const isLimitReached = productCount >= maxProducts;

  return (
    <LinearGradient
      colors={['#1F2937', '#111827']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.container, { paddingTop: insets.top }]}
    >
      <SafeAreaView style={styles.content}>
        <View style={styles.header}>
          <View style={styles.titleSection}>
            <Text style={styles.title}>{title}</Text>
            {showStats && (
              <View style={styles.statsContainer}>
                <Text style={styles.stats}>
                  {productCount}/{maxProducts}
                </Text>
                {isLimitReached && (
                  <Text style={styles.limitBadge}>✓ FULL</Text>
                )}
              </View>
            )}
          </View>

          <View style={styles.actions}>
            {onAddPress && (
              <IconButton
                icon="plus-circle"
                iconColor="#FFFFFF"
                size={28}
                onPress={onAddPress}
                style={[
                  styles.addButton,
                  isLimitReached && styles.addButtonDisabled,
                ]}
              />
            )}
          </View>
        </View>

        {/* Decorative Line */}
        <View style={styles.divider} />
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1F2937',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  content: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  titleSection: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  stats: {
    fontSize: 12,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.7)',
    letterSpacing: 0.3,
  },
  limitBadge: {
    fontSize: 11,
    fontWeight: '700',
    color: '#10B981',
    paddingHorizontal: 8,
    paddingVertical: 2,
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  addButton: {
    margin: 0,
  },
  addButtonDisabled: {
    opacity: 0.5,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    marginTop: 12,
  },
});

export default PremiumHeader;
