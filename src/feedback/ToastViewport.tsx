import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useToast, ToastMessage } from './ToastContext';
import { borderRadius, colors, shadows, spacing, typography } from '../theme';

const iconByType: Record<ToastMessage['type'], keyof typeof Ionicons.glyphMap> = {
  success: 'checkmark-circle',
  error: 'alert-circle',
  warning: 'warning',
  info: 'information-circle',
};

const colorByType: Record<ToastMessage['type'], string> = {
  success: colors.success,
  error: colors.error,
  warning: colors.warning,
  info: colors.primary,
};

const ToastItem: React.FC<{ toast: ToastMessage; onDismiss: () => void }> = ({
  toast,
  onDismiss,
}) => {
  const translateY = useRef(new Animated.Value(-16)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: 0,
        duration: 220,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 220,
        useNativeDriver: true,
      }),
    ]).start();
  }, [opacity, translateY]);

  return (
    <Animated.View
      style={[
        styles.toast,
        {
          opacity,
          transform: [{ translateY }],
          borderLeftColor: colorByType[toast.type],
        },
      ]}
      accessibilityRole="alert"
    >
      <Ionicons name={iconByType[toast.type]} size={22} color={colorByType[toast.type]} />
      <Text style={styles.message}>{toast.message}</Text>
      <TouchableOpacity onPress={onDismiss} accessibilityRole="button">
        <Ionicons name="close" size={18} color={colors.textMuted} />
      </TouchableOpacity>
    </Animated.View>
  );
};

export const ToastViewport: React.FC = () => {
  const { toasts, dismissToast } = useToast();

  return (
    <View pointerEvents="box-none" style={styles.viewport}>
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onDismiss={() => dismissToast(toast.id)} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  viewport: {
    position: 'absolute',
    top: spacing.lg,
    left: spacing.md,
    right: spacing.md,
    zIndex: 1000,
    alignItems: 'center',
    gap: spacing.sm,
  },
  toast: {
    width: '100%',
    maxWidth: 520,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    borderLeftWidth: 4,
    padding: spacing.md,
    ...shadows.card,
  },
  message: {
    ...typography.bodySmall,
    color: colors.text,
    flex: 1,
  },
});
