import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, typography } from '../theme';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  light?: boolean;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  title,
  subtitle,
  light = false,
}) => (
  <View style={styles.container}>
    <Text style={[styles.title, light && styles.titleLight]}>{title}</Text>
    <View style={[styles.line, light && styles.lineLight]} />
    {subtitle && (
      <Text style={[styles.subtitle, light && styles.subtitleLight]}>
        {subtitle}
      </Text>
    )}
  </View>
);

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  title: {
    ...typography.h2,
    marginBottom: spacing.sm,
  },
  titleLight: {
    color: colors.white,
  },
  line: {
    width: 48,
    height: 3,
    backgroundColor: colors.primary,
    borderRadius: 2,
    marginBottom: spacing.sm,
  },
  lineLight: {
    backgroundColor: 'rgba(255,255,255,0.6)',
  },
  subtitle: {
    ...typography.bodySmall,
  },
  subtitleLight: {
    color: 'rgba(255,255,255,0.85)',
  },
});
