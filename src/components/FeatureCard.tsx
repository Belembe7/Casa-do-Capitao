import React, { useRef } from 'react';
import { Animated, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Feature } from '../types';
import { colors, spacing, borderRadius, shadows, typography } from '../theme';

const iconMap: Record<string, keyof typeof Ionicons.glyphMap> = {
  wifi: 'wifi',
  restaurant: 'restaurant',
  water: 'water',
  cafe: 'cafe',
  bed: 'bed',
  time: 'time',
  shirt: 'shirt',
  airplane: 'airplane',
  car: 'car',
  eye: 'eye',
};

interface FeatureCardProps {
  feature: Feature;
  onPress?: () => void;
  compact?: boolean;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({
  feature,
  onPress,
  compact = false,
}) => {
  const iconName = iconMap[feature.icon] ?? 'star';
  const Wrapper = onPress ? TouchableOpacity : View;
  const lift = useRef(new Animated.Value(0)).current;
  const scale = lift.interpolate({ inputRange: [0, 1], outputRange: [1, 1.02] });

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Wrapper
        style={[styles.card, compact && styles.compact]}
        onPress={onPress}
        onPressIn={() => Animated.timing(lift, { toValue: 1, duration: 120, useNativeDriver: true }).start()}
        onPressOut={() => Animated.timing(lift, { toValue: 0, duration: 180, useNativeDriver: true }).start()}
        activeOpacity={onPress ? 0.82 : 1}
        accessibilityRole={onPress ? 'button' : undefined}
      >
        <View style={styles.iconContainer}>
          <Ionicons name={iconName} size={compact ? 24 : 28} color={colors.primary} />
        </View>
        <Text style={[styles.title, compact && styles.titleCompact]} numberOfLines={2}>
          {feature.title}
        </Text>
        {!compact && (
          <Text style={styles.description} numberOfLines={3}>
            {feature.description}
          </Text>
        )}
      </Wrapper>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    alignItems: 'center',
    ...shadows.card,
    flex: 1,
    minWidth: 140,
  },
  compact: {
    padding: spacing.sm,
    minWidth: 100,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.grayLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  title: {
    ...typography.h3,
    fontSize: 15,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  titleCompact: {
    fontSize: 13,
    marginBottom: 0,
  },
  description: {
    ...typography.caption,
    textAlign: 'center',
    color: colors.textLight,
  },
});
