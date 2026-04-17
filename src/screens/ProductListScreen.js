import React, { useState, useCallback } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  Alert,
  SafeAreaView,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { useFocusEffect } from '@react-navigation/native';
import { Text, ActivityIndicator } from 'react-native-paper';
import { setProducts, deleteProduct } from '../redux/slices/productSlice';
import { getProductsFromStorage, saveProductsToStorage } from '../utils/storageUtils';
import ProductCard from '../components/ProductCard';
import PremiumHeader from '../components/PremiumHeader';
import PremiumBackground from '../components/PremiumBackground';
import { appColors } from '../themes/theme';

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
      <Text style={styles.emptyIcon}>📦</Text>
      <Text style={styles.emptyTitle}>No Products Yet</Text>
      <Text style={styles.emptyText}>
        Tap the + button to add your first product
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
    <PremiumBackground>
      <View style={styles.container}>
        <PremiumHeader
          title="My Products"
          productCount={products.length}
          maxProducts={5}
          onAddPress={handleAddProduct}
          showStats={true}
        />

        {loading ? (
          <View style={styles.centerContainer}>
            <ActivityIndicator animating={true} size="large" color="#FFFFFF" />
          </View>
        ) : (
          <FlatList
            data={products}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={renderEmptyState}
            showsVerticalScrollIndicator={false}
            scrollIndicatorInsets={{ right: 1 }}
          />
        )}
      </View>
    </PremiumBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    paddingHorizontal: 12,
    paddingTop: 16,
    paddingBottom: 32,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyIcon: {
    fontSize: 80,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.7)',
    textAlign: 'center',
    lineHeight: 24,
  },
});

export default ProductListScreen;
