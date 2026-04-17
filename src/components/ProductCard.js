import React from 'react';
import { View, StyleSheet, Image, Alert } from 'react-native';
import { Card, Text, IconButton } from 'react-native-paper';
import { LinearGradient } from 'expo-linear-gradient';
import { appColors } from '../themes/theme';

const ProductCard = ({ product, onEdit, onDelete }) => {
  const handleDelete = () => {
    Alert.alert(
      'Delete Product',
      `Are you sure you want to delete "${product.name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          onPress: () => onDelete(product.id),
          style: 'destructive',
        },
      ]
    );
  };

  return (
    <LinearGradient
      colors={['rgba(255, 255, 255, 0.95)', 'rgba(255, 255, 255, 0.9)']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}
    >
      <Card style={styles.card}>
        <Card.Content>
          <View style={styles.container}>
            {product.photo && (
              <View style={styles.imageWrapper}>
                <Image
                  source={{ uri: product.photo }}
                  style={styles.image}
                  resizeMode="cover"
                />
                <View style={styles.imageBorder} />
              </View>
            )}
            <View style={styles.info}>
              <Text style={styles.name} numberOfLines={1}>
                {product.name}
              </Text>
              <View style={styles.priceContainer}>
                <Text style={styles.priceLabel}>Price</Text>
                <Text style={styles.price}>
                  ${parseFloat(product.price).toFixed(2)}
                </Text>
              </View>
              <Text style={styles.id}>ID: {product.id.slice(-6)}</Text>
            </View>
            <View style={styles.actions}>
              <IconButton
                icon="pencil"
                size={22}
                iconColor="#6366F1"
                style={styles.actionButton}
                onPress={() => onEdit(product)}
              />
              <IconButton
                icon="delete"
                size={22}
                iconColor="#EF4444"
                style={styles.actionButton}
                onPress={handleDelete}
              />
            </View>
          </View>
        </Card.Content>
      </Card>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradient: {
    marginBottom: 12,
    borderRadius: 14,
    overflow: 'hidden',
  },
  card: {
    backgroundColor: 'transparent',
    elevation: 0,
    paddingHorizontal: 0,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  imageWrapper: {
    position: 'relative',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
  },
  imageBorder: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'rgba(99, 102, 241, 0.2)',
  },
  info: {
    flex: 1,
    justifyContent: 'space-between',
    height: 90,
    paddingVertical: 6,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
    letterSpacing: 0.3,
  },
  priceContainer: {
    marginBottom: 4,
  },
  priceLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#6B7280',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  price: {
    fontSize: 18,
    fontWeight: '800',
    color: '#6366F1',
    letterSpacing: 0.5,
  },
  id: {
    fontSize: 11,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  actions: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: -8,
  },
  actionButton: {
    margin: 0,
  },
});

export default ProductCard;
