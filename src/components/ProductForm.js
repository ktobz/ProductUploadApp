import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Image, ScrollView, Alert } from 'react-native';
import { TextInput, Button, Text, IconButton } from 'react-native-paper';
import * as ImagePicker from 'expo-image-picker';
import { appColors } from '../themes/theme';

const ProductForm = ({ product = null, onSubmit, isLoading = false }) => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [photo, setPhoto] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (product) {
      setName(product.name || '');
      setPrice(product.price?.toString() || '');
      setPhoto(product.photo || null);
    }
  }, [product]);

  const validateForm = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = 'Product name is required';
    }

    if (!price.trim()) {
      newErrors.price = 'Price is required';
    } else if (isNaN(parseFloat(price)) || parseFloat(price) < 0) {
      newErrors.price = 'Price must be a valid number';
    }

    if (!photo) {
      newErrors.photo = 'Product photo is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const pickImage = async () => {
    try {
      const { status } =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (status !== 'granted') {
        Alert.alert(
          'Permission Denied',
          'Permission to access camera roll is required'
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.7,
      });

      if (!result.canceled) {
        setPhoto(result.assets[0].uri);
        setErrors({ ...errors, photo: null });
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick image');
      console.error(error);
    }
  };

  const handleSubmit = () => {
    if (validateForm()) {
      onSubmit({
        name: name.trim(),
        price: parseFloat(price),
        photo,
      });
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Product Photo</Text>

        <View style={styles.photoContainer}>
          {photo ? (
            <View style={styles.photoWrapper}>
              <Image source={{ uri: photo }} style={styles.photo} />
              <IconButton
                icon="close-circle"
                size={30}
                iconColor={appColors.error}
                style={styles.removePhotoBtn}
                onPress={() => {
                  setPhoto(null);
                  setErrors({ ...errors, photo: null });
                }}
              />
            </View>
          ) : (
            <Button
              mode="outlined"
              onPress={pickImage}
              icon="image-plus"
              style={styles.photoButton}
              contentStyle={styles.photoButtonContent}
              textColor={appColors.primary}
            >
              Choose Photo
            </Button>
          )}
        </View>
        {errors.photo && (
          <Text style={styles.errorText}>{errors.photo}</Text>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Product Name</Text>
        <TextInput
          placeholder="Enter product name"
          value={name}
          onChangeText={setName}
          style={styles.input}
          mode="outlined"
          outlineStyle={styles.outline}
          placeholderTextColor={appColors.textLight}
          error={!!errors.name}
        />
        {errors.name && (
          <Text style={styles.errorText}>{errors.name}</Text>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Price ($)</Text>
        <TextInput
          placeholder="Enter product price"
          value={price}
          onChangeText={setPrice}
          keyboardType="decimal-pad"
          style={styles.input}
          mode="outlined"
          outlineStyle={styles.outline}
          placeholderTextColor={appColors.textLight}
          error={!!errors.price}
        />
        {errors.price && (
          <Text style={styles.errorText}>{errors.price}</Text>
        )}
      </View>

      <Button
        mode="contained"
        onPress={handleSubmit}
        loading={isLoading}
        disabled={isLoading}
        style={styles.submitButton}
        contentStyle={styles.submitButtonContent}
      >
        {product ? 'Update Product' : 'Add Product'}
      </Button>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: appColors.background,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: appColors.text,
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  input: {
    backgroundColor: appColors.surface,
    fontSize: 16,
  },
  outline: {
    borderRadius: 8,
    borderColor: appColors.border,
  },
  photoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoWrapper: {
    position: 'relative',
  },
  photo: {
    width: 150,
    height: 150,
    borderRadius: 12,
    backgroundColor: appColors.background,
  },
  removePhotoBtn: {
    position: 'absolute',
    top: -10,
    right: -10,
    backgroundColor: appColors.surface,
    borderRadius: 20,
  },
  photoButton: {
    borderColor: appColors.primary,
    borderWidth: 2,
    borderRadius: 8,
    width: '100%',
  },
  photoButtonContent: {
    height: 60,
  },
  errorText: {
    color: appColors.error,
    fontSize: 12,
    marginTop: 6,
    fontWeight: '500',
  },
  submitButton: {
    marginTop: 12,
    marginBottom: 32,
    borderRadius: 8,
    backgroundColor: appColors.secondary,
  },
  submitButtonContent: {
    height: 48,
    justifyContent: 'center',
  },
});

export default ProductForm;
