import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { useTranslation } from 'react-i18next';
import { Ionicons } from '@expo/vector-icons';
import { Room } from '../types';
import { colors, spacing, borderRadius, shadows, typography } from '../theme';
import { AppButton } from './AppButton';
import { Skeleton } from './Skeleton';

interface RoomCardProps {
  room: Room;
  onPressDetails: () => void;
}

export const RoomCard: React.FC<RoomCardProps> = ({ room, onPressDetails }) => {
  const { t } = useTranslation();
  const [loaded, setLoaded] = useState(false);

  return (
  <View style={styles.card}>
    {!loaded && <Skeleton height={200} radius={0} />}
    <Image
      source={{ uri: room.image }}
      style={[styles.image, !loaded && styles.hiddenImage]}
      contentFit="cover"
      transition={300}
      onLoadEnd={() => setLoaded(true)}
    />
    <View style={styles.content}>
      <Text style={styles.name}>{room.name}</Text>
      <Text style={styles.description} numberOfLines={2}>
        {room.shortDescription}
      </Text>
      <View style={styles.amenitiesRow}>
        {room.amenities.slice(0, 3).map((amenity) => (
          <View key={amenity} style={styles.amenityTag}>
            <Ionicons name="checkmark-circle" size={14} color={colors.primaryLight} />
            <Text style={styles.amenityText} numberOfLines={1}>
              {amenity}
            </Text>
          </View>
        ))}
      </View>
      <View style={styles.footer}>
        <View style={styles.capacity}>
          <Ionicons name="people-outline" size={16} color={colors.textLight} />
          <Text style={styles.capacityText}>
            {t('common.upTo')} {room.capacity} {t('common.guests')}
          </Text>
        </View>
        <AppButton
          title={t('common.viewDetails')}
          onPress={onPressDetails}
          variant="terracotta"
          style={styles.button}
        />
      </View>
    </View>
  </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    marginBottom: spacing.lg,
    ...shadows.card,
  },
  image: {
    width: '100%',
    height: 200,
  },
  hiddenImage: {
    height: 0,
    opacity: 0,
  },
  content: {
    padding: spacing.md,
  },
  name: {
    ...typography.h3,
    marginBottom: spacing.xs,
  },
  description: {
    ...typography.bodySmall,
    marginBottom: spacing.sm,
  },
  amenitiesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginBottom: spacing.md,
  },
  amenityTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.grayLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.sm,
    maxWidth: '48%',
  },
  amenityText: {
    ...typography.caption,
    color: colors.text,
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  capacity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flex: 1,
  },
  capacityText: {
    ...typography.caption,
    color: colors.textLight,
  },
  button: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    minHeight: 40,
  },
});
