import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelector, useDispatch } from 'react-redux';
import { LinearGradient } from 'expo-linear-gradient';
import { IconButton, Text, Button } from 'react-native-paper';
import {
  addProduct,
  updateProduct,
  deleteProduct,
} from '../redux/slices/productSlice';
import { saveProductsToStorage } from '../utils/storageUtils';
import ProductForm from '../components/ProductForm';
import PremiumBackground from '../components/PremiumBackground';
import { appColors } from '../themes/theme';

const AddProductScreen = ({ navigation, route }) => {
  const dispatch = useDispatch();
  const insets = useSafeAreaInsets();
  const { products } = useSelector((state) => state.products);
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const product = route?.params?.product;

  useEffect(() => {
    if (product) {
      setIsEditing(true);
    }
  }, [product]);

  const handleSubmit = async (formData) => {
    setLoading(true);
    try {
      if (isEditing && product) {
        // Update existing product
        dispatch(updateProduct({ id: product.id, ...formData }));
      } else {
        // Add new product
        if (products.length >= 5) {
          Alert.alert(
            '⛔ Limit Reached',
            'You have reached the maximum of 5 products. Please delete one to add another.',
            [{ text: 'OK' }],
            { cancelable: false }
          );
          setLoading(false);
          return;
        }

        dispatch(addProduct(formData));
      }

      // Get updated products from Redux state
      setTimeout(async () => {
        const updatedProducts = isEditing
          ? products.map((p) =>
              p.id === product.id ? { ...p, ...formData } : p
            )
          : [
              ...products,
              {
                id: Date.now().toString(),
                ...formData,
              },
            ];

        // Save to storage
        const saved = await saveProductsToStorage(updatedProducts);

        if (saved) {
          const action = isEditing ? 'Updated' : 'Added';
          Alert.alert(
            '✅ Success',
            `Product ${action.toLowerCase()} successfully!`,
            [
              {
                text: 'OK',
                onPress: () => {
                  navigation.goBack();
                },
              },
            ]
          );

          // Show limit reached notification if needed
          if (updatedProducts.length >= 5 && !isEditing) {
            setTimeout(() => {
              Alert.alert(
                '🎉 Limit Reached!',
                'You have reached the maximum of 5 products.'
              );
            }, 500);
          }
        } else {
          Alert.alert('❌ Error', 'Failed to save product. Please try again.');
        }

        setLoading(false);
      }, 100);
    } catch (error) {
      Alert.alert('❌ Error', 'An error occurred. Please try again.');
      console.error('Submit error:', error);
      setLoading(false);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      '🗑️ Delete Product',
      `Are you sure you want to delete "${product.name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          onPress: async () => {
            setLoading(true);
            try {
              dispatch(deleteProduct(product.id));

              // Get updated products and save
              const updatedProducts = products.filter(
                (p) => p.id !== product.id
              );
              const saved = await saveProductsToStorage(updatedProducts);

              if (saved) {
                Alert.alert('✅ Deleted', 'Product deleted successfully!', [
                  {
                    text: 'OK',
                    onPress: () => {
                      navigation.goBack();
                    },
                  },
                ]);
              } else {
                Alert.alert('❌ Error', 'Failed to delete product.');
              }
            } catch (error) {
              Alert.alert('❌ Error', 'An error occurred.');
            } finally {
              setLoading(false);
            }
          },
          style: 'destructive',
        },
      ]
    );
  };

  return (
    <PremiumBackground>
      <View style={styles.container}>
        {/* Premium Header */}
        <LinearGradient
          colors={['#1F2937', '#111827']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.header, { paddingTop: insets.top }]}
        >
          <View style={styles.headerContent}>
            <IconButton
              icon="arrow-left"
              iconColor="#FFFFFF"
              size={28}
              onPress={() => navigation.goBack()}
            />
            <Text style={styles.headerTitle}>
              {isEditing ? 'Edit Product' : 'Add New Product'}
            </Text>
            <View style={{ width: 40 }} />
          </View>
          <View style={styles.headerDivider} />
        </LinearGradient>

        {/* Form Content */}
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardAvoid}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
        >
          <ScrollView
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            <ProductForm
              product={product}
              onSubmit={handleSubmit}
              isLoading={loading}
            />

            {isEditing && (
              <View style={styles.deleteButtonContainer}>
                <Button
                  mode="outlined"
                  onPress={handleDelete}
                  loading={loading}
                  disabled={loading}
                  textColor={appColors.error}
                  style={styles.deleteButton}
                >
                  Delete Product
                </Button>
              </View>
            )}
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </PremiumBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  header: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 4,
    paddingVertical: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  headerDivider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  keyboardAvoid: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 32,
  },
  deleteButtonContainer: {
    marginTop: 20,
    marginBottom: 20,
  },
  deleteButton: {
    borderColor: appColors.error,
    borderRadius: 8,
    borderWidth: 1.5,
  },
});

export default AddProductScreen;
