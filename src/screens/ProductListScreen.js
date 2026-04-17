import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import {
  Alert,
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import ProductCard from '../components/ProductCard';
import { deleteProduct, setProducts } from '../redux/slices/productSlice';
import { getProductsFromStorage, saveProductsToStorage } from '../utils/storageUtils';

const ProductListScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const { products, isLimitReached } = useSelector((state) => state.products);
  const [loading, setLoading] = useState(false);

  // Load products from storage when screen is focused
  useFocusEffect(
    useCallback(() => {
      loadProducts();
    }, [])
  );

  const loadProducts = async () => {
    setLoading(true);
    try {
      const savedProducts = await getProductsFromStorage();
      dispatch(setProducts(savedProducts));

      // Show limit reached notification
      if (savedProducts.length >= 5) {
        setTimeout(() => {
          Alert.alert(
            '🎉 Product Limit Reached!',
            'You have reached the maximum of 5 products.',
            [{ text: 'OK' }],
            { cancelable: true }
          );
        }, 500);
      }
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEditProduct = (product) => {
    navigation.navigate('AddProduct', { product });
  };

  const handleDeleteProduct = async (id, productName) => {
    Alert.alert(
      '🗑️ Delete Product',
      `Are you sure you want to delete "${productName}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          onPress: async () => {
            try {
              dispatch(deleteProduct(id));
              const updatedProducts = products.filter((p) => p.id !== id);
              await saveProductsToStorage(updatedProducts);
            } catch (error) {
              Alert.alert('Error', 'Failed to delete product');
            }
          },
          style: 'destructive',
        },
      ]
    );
  };

  const handleAddProduct = () => {
    if (isLimitReached) {
      Alert.alert(
        '⛔ Limit Reached',
        'You have already added 5 products. Delete one to add more.',
        [{ text: 'OK' }],
        { cancelable: true }
      );
      return;
    }
    navigation.navigate('AddProduct');
  };

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <View style={styles.emptyIconContainer}>
        <Text style={styles.emptyIcon}>�</Text>
      </View>
      <Text style={styles.emptyTitle}>Premium Collection</Text>
      <Text style={styles.emptySubtitle}>Start Your Electronics Empire</Text>
      <Text style={styles.emptyText}>
        Curate your exclusive inventory of premium electronics
      </Text>
    </View>
  );

  const renderItem = ({ item }) => (
    <ProductCard
      product={item}
      onEdit={handleEditProduct}
      onDelete={() => handleDeleteProduct(item.id, item.name)}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A0A" />
      {/* Background Wallpaper */}
      <LinearGradient
        colors={['#0A0A0A', '#1A1A1A', '#0F0F0F']}
        style={styles.backgroundGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />
      
      {/* Premium Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.brandName}>LUXE</Text>
          <Text style={styles.brandSubtitle}>Electronics</Text>
        </View>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Premium Collection</Text>
          <View style={styles.countContainer}>
            <Text style={styles.countText}>
              {products.length}/5
            </Text>
            <Text style={styles.countLabel}>Items</Text>
          </View>
        </View>
        {isLimitReached && (
          <View style={styles.limitBadge}>
            <Text style={styles.limitBadgeText}>✓ Collection Complete</Text>
          </View>
        )}
      </View>

      {/* Premium Electronics Writeup */}
      <View style={styles.writeupSection}>
        <View style={styles.writeupHeader}>
          <Text style={styles.writeupTitle}>⚡ Premium Electronics Manager</Text>
          <View style={styles.goldAccent} />
        </View>
        <Text style={styles.writeupText}>
          Elevate your electronics empire with our premium inventory management system. Curate an exclusive collection of up to 5 luxury products including cutting-edge smartphones, high-performance laptops, premium tablets, and sophisticated accessories. Track product details, professional photography, and strategic pricing all within this elegant interface.
        </Text>
        <View style={styles.featureRow}>
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>👑</Text>
            <Text style={styles.featureText}>Premium Quality</Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>📊</Text>
            <Text style={styles.featureText}>Smart Analytics</Text>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>🎯</Text>
            <Text style={styles.featureText}>Elite Curation</Text>
          </View>
        </View>
      </View>

      {/* List */}
      {loading ? (
        <View style={styles.centerContainer}>
          <Text>Loading...</Text>
        </View>
      ) : (
        <>
          <FlatList
            data={products}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={renderEmptyState}
            scrollIndicatorInsets={{ right: 1 }}
          />

          {/* Premium Add Button */}
          <TouchableOpacity
            style={[
              styles.addButton,
              isLimitReached && styles.addButtonDisabled,
            ]}
            onPress={handleAddProduct}
            activeOpacity={0.8}
          >
            <View style={styles.addButtonContent}>
              <Text style={styles.addButtonText}>+</Text>
              <Text style={styles.addButtonText}>Add Premium Item</Text>
            </View>
          </TouchableOpacity>
        </>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: appColors.background,
  },
  backgroundGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    opacity: 0.9,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 24,
    backgroundColor: appColors.primary,
    borderBottomWidth: 1,
    borderBottomColor: appColors.gold,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 16,
  },
  brandName: {
    fontSize: 28,
    fontWeight: '900',
    color: appColors.gold,
    letterSpacing: 4,
    marginRight: 8,
  },
  brandSubtitle: {
    fontSize: 14,
    fontWeight: '300',
    color: appColors.textSecondary,
    letterSpacing: 2,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: appColors.text,
    letterSpacing: 1,
  },
  countContainer: {
    alignItems: 'center',
  },
  countText: {
    fontSize: 24,
    fontWeight: '700',
    color: appColors.gold,
  },
  countLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: appColors.textSecondary,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  limitBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: appColors.gold,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  limitBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: appColors.primary,
    letterSpacing: 0.5,
  },
  writeupSection: {
    marginHorizontal: 16,
    marginVertical: 16,
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: appColors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: appColors.border,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  writeupHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  writeupTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: appColors.text,
    letterSpacing: 0.5,
    flex: 1,
  },
  goldAccent: {
    width: 40,
    height: 3,
    backgroundColor: appColors.gold,
    borderRadius: 2,
  },
  writeupText: {
    fontSize: 15,
    color: appColors.textSecondary,
    lineHeight: 24,
    fontWeight: '400',
    marginBottom: 16,
  },
  featureRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  featureItem: {
    alignItems: 'center',
    flex: 1,
  },
  featureIcon: {
    fontSize: 20,
    marginBottom: 6,
  },
  featureText: {
    fontSize: 11,
    color: appColors.textMuted,
    fontWeight: '600',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 120,
  },
  addButton: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    backgroundColor: appColors.gold,
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 16,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    borderWidth: 1,
    borderColor: appColors.platinum,
  },
  addButtonDisabled: {
    backgroundColor: appColors.surfaceLight,
    borderWidth: 1,
    borderColor: appColors.border,
    opacity: 0.7,
  },
  addButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: {
    color: appColors.primary,
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.5,
    marginHorizontal: 4,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingVertical: 60,
  },
  emptyIconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: appColors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 2,
    borderColor: appColors.gold,
  },
  emptyIcon: {
    fontSize: 48,
  },
  emptyTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: appColors.text,
    marginBottom: 8,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  emptySubtitle: {
    fontSize: 14,
    fontWeight: '600',
    color: appColors.gold,
    marginBottom: 16,
    textAlign: 'center',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  emptyText: {
    fontSize: 16,
    color: appColors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    fontWeight: '400',
  },
});

export default ProductListScreen;
