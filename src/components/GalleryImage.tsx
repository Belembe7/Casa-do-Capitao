import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { colors, borderRadius, spacing, typography } from '../theme';
import { Skeleton } from './Skeleton';

interface GalleryImageProps {
  uri: string;
  title?: string;
  onPress?: () => void;
  size?: number;
}

export const GalleryImage: React.FC<GalleryImageProps> = ({
  uri,
  title,
  onPress,
  size,
}) => {
  const [loaded, setLoaded] = useState(false);
  const Wrapper = onPress ? TouchableOpacity : View;

  return (
    <Wrapper
      style={[styles.container, size ? { width: size, height: size } : undefined]}
      onPress={onPress}
      activeOpacity={onPress ? 0.85 : 1}
      accessibilityRole={onPress ? 'imagebutton' : 'image'}
    >
      {!loaded && <Skeleton height="100%" radius={borderRadius.md} style={styles.skeleton} />}
      <Image
        source={{ uri }}
        style={[styles.image, !loaded && styles.hiddenImage]}
        contentFit="cover"
        transition={250}
        onLoadEnd={() => setLoaded(true)}
      />
      {title && (
        <View style={styles.overlay}>
          <Text style={styles.title} numberOfLines={2}>
            {title}
          </Text>
        </View>
      )}
    </Wrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: borderRadius.md,
    overflow: 'hidden',
    margin: spacing.xs,
    backgroundColor: colors.grayLight,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  hiddenImage: {
    opacity: 0,
  },
  skeleton: {
    ...StyleSheet.absoluteFillObject,
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(14, 90, 60, 0.75)',
    padding: spacing.sm,
  },
  title: {
    ...typography.caption,
    color: colors.white,
    fontWeight: '500',
  },
});
