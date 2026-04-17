import React, { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

import { Notification } from '@/components/notification';
import { ProductForm } from '@/components/product-form';
import { ProductList } from '@/components/product-list';
import { ProductStats } from '@/components/product-stats';
import { AppDispatch } from '@/store/index';
import {
    addProduct,
    clearLimitReachedNotification,
    removeProduct,
    selectIsLimitReached,
    selectProductCount,
    selectProducts,
    selectRemainingSlots,
} from '@/store/productSlice';

export default function ProductsScreen() {
  const dispatch = useDispatch<AppDispatch>();
  const products = useSelector(selectProducts);
  const totalCount = useSelector(selectProductCount);
  const remainingSlots = useSelector(selectRemainingSlots);
  const isLimitReached = useSelector(selectIsLimitReached);
  const [showLimitNotification, setShowLimitNotification] = useState(false);

  useEffect(() => {
    if (isLimitReached && !showLimitNotification) {
      setShowLimitNotification(true);
    }
  }, [isLimitReached]);

  const handleAddProduct = (data: { name: string; price: number; image: string }) => {
    dispatch(addProduct(data));
  };

  const handleDeleteProduct = (id: string) => {
    dispatch(removeProduct(id));
  };

  const handleDismissNotification = () => {
    setShowLimitNotification(false);
    dispatch(clearLimitReachedNotification());
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Product Stats */}
          <ProductStats totalCount={totalCount} remainingSlots={remainingSlots} />

          {/* Product Form */}
          <ProductForm
            onSubmit={handleAddProduct}
            isDisabled={isLimitReached}
          />

          {/* Product List */}
          <ProductList products={products} onDelete={handleDeleteProduct} />
        </ScrollView>

        {/* Limit Reached Notification */}
        <Notification
          visible={showLimitNotification}
          message="🎉 Product limit reached! You can upload up to 5 products."
          type="warning"
          onDismiss={handleDismissNotification}
          autoHideDuration={6000}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 32,
  },
});
