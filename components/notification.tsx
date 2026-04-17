import React, { useEffect, useState } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface NotificationProps {
  visible: boolean;
  message: string;
  type?: 'success' | 'warning' | 'error' | 'info';
  onDismiss: () => void;
  autoHideDuration?: number;
}

export const Notification: React.FC<NotificationProps> = ({
  visible,
  message,
  type = 'info',
  onDismiss,
  autoHideDuration = 5000,
}) => {
  const [slideAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    if (visible) {
      Animated.spring(slideAnim, {
        toValue: 1,
        useNativeDriver: true,
        tension: 60,
        friction: 10,
      }).start();

      const timer = setTimeout(() => {
        dismissNotification();
      }, autoHideDuration);

      return () => clearTimeout(timer);
    }
  }, [visible]);

  const dismissNotification = () => {
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      onDismiss();
    });
  };

  if (!visible) return null;

  const getNotificationStyle = () => {
    switch (type) {
      case 'success':
        return { backgroundColor: '#10b981', icon: '✓' };
      case 'warning':
        return { backgroundColor: '#f59e0b', icon: '⚠️' };
      case 'error':
        return { backgroundColor: '#ee5a52', icon: '✕' };
      case 'info':
      default:
        return { backgroundColor: '#0066cc', icon: 'ℹ' };
    }
  };

  const notificationStyle = getNotificationStyle();

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [
            {
              translateY: slideAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [-100, 0],
              }),
            },
          ],
        },
      ]}
    >
      <View style={[styles.notification, { backgroundColor: notificationStyle.backgroundColor }]}>
        <Text style={styles.icon}>{notificationStyle.icon}</Text>
        <Text style={styles.message}>{message}</Text>
        <TouchableOpacity onPress={dismissNotification} style={styles.closeButton}>
          <Text style={styles.closeText}>✕</Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 999,
    paddingTop: 8,
    paddingHorizontal: 16,
  },
  notification: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  icon: {
    fontSize: 18,
    marginRight: 12,
    fontWeight: '600',
  },
  message: {
    flex: 1,
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
  },
  closeButton: {
    padding: 4,
    marginLeft: 12,
  },
  closeText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});
