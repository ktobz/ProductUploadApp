import * as ImagePicker from 'expo-image-picker';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

interface ProductFormProps {
  onSubmit: (data: { name: string; price: number; image: string }) => void;
  isLoading?: boolean;
  isDisabled?: boolean;
}

export const ProductForm: React.FC<ProductFormProps> = ({ onSubmit, isLoading = false, isDisabled = false }) => {
  const [productName, setProductName] = useState('');
  const [productPrice, setProductPrice] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [errors, setErrors] = useState<{ name?: string; price?: string }>({});

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled) {
        setImage(result.assets[0].uri);
      }
    } catch (error) {
      console.error('Error picking image:', error);
    }
  };

  const validateForm = () => {
    const newErrors: { name?: string; price?: string } = {};

    if (!productName.trim()) {
      newErrors.name = 'Product name is required';
    }

    if (!productPrice.trim()) {
      newErrors.price = 'Price is required';
    } else if (isNaN(parseFloat(productPrice)) || parseFloat(productPrice) <= 0) {
      newErrors.price = 'Please enter a valid price';
    }

    if (!image) {
      newErrors.price = (newErrors.price || '') + (newErrors.price ? '\n' : '') + 'Image is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      onSubmit({
        name: productName.trim(),
        price: parseFloat(productPrice),
        image: image!,
      });
      setProductName('');
      setProductPrice('');
      setImage(null);
      setErrors({});
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.title}>Add New Product</Text>

      {/* Image Picker */}
      <TouchableOpacity
        style={[styles.imagePicker, isDisabled && styles.disabledButton]}
        onPress={pickImage}
        disabled={isDisabled || isLoading}
      >
        {image ? (
          <Image source={{ uri: image }} style={styles.previewImage} />
        ) : (
          <View style={styles.imagePickerPlaceholder}>
            <Text style={styles.imagePickerText}>📸</Text>
            <Text style={styles.imagePickerLabel}>Tap to select product image</Text>
          </View>
        )}
      </TouchableOpacity>

      {/* Product Name Input */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Product Name *</Text>
        <TextInput
          style={[styles.input, errors.name && styles.inputError]}
          placeholder="Enter product name"
          value={productName}
          onChangeText={setProductName}
          placeholderTextColor="#999"
          editable={!isDisabled && !isLoading}
        />
        {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
      </View>

      {/* Price Input */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Price ($) *</Text>
        <TextInput
          style={[styles.input, errors.price && styles.inputError]}
          placeholder="0.00"
          value={productPrice}
          onChangeText={setProductPrice}
          keyboardType="decimal-pad"
          placeholderTextColor="#999"
          editable={!isDisabled && !isLoading}
        />
        {errors.price && <Text style={styles.errorText}>{errors.price}</Text>}
      </View>

      {/* Submit Button */}
      <TouchableOpacity
        style={[styles.submitButton, (isDisabled || isLoading) && styles.disabledButton]}
        onPress={handleSubmit}
        disabled={isDisabled || isLoading}
      >
        {isLoading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.submitButtonText}>
            {isDisabled ? '⚠️ Limit Reached' : '✓ Add Product'}
          </Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 24,
    marginTop: 12,
  },
  imagePicker: {
    width: '100%',
    height: 220,
    borderRadius: 16,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    borderStyle: 'dashed',
    overflow: 'hidden',
  },
  imagePickerPlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  imagePickerText: {
    fontSize: 40,
    marginBottom: 8,
  },
  imagePickerLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  previewImage: {
    width: '100%',
    height: '100%',
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#1a1a1a',
    backgroundColor: '#fff',
  },
  inputError: {
    borderColor: '#ee5a52',
  },
  errorText: {
    color: '#ee5a52',
    fontSize: 12,
    marginTop: 6,
    fontWeight: '500',
  },
  submitButton: {
    backgroundColor: '#0066cc',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 32,
    elevation: 3,
    shadowColor: '#0066cc',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
  },
  disabledButton: {
    backgroundColor: '#ccc',
    opacity: 0.6,
    elevation: 0,
    shadowOpacity: 0,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
