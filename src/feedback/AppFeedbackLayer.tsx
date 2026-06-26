import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { borderRadius, colors, spacing, typography } from '../theme';
import { useToast } from './ToastContext';

export const AppFeedbackLayer: React.FC = () => {
  const { t } = useTranslation();
  const { showToast } = useToast();
  const [isOffline, setIsOffline] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const progress = useRef(new Animated.Value(0)).current;

  const checkConnection = useCallback(() => {
    const offline = Platform.OS === 'web' && typeof navigator !== 'undefined' && !navigator.onLine;
    setIsOffline(offline);
    if (!offline) {
      showToast('success', t('feedback.updated'));
    }
  }, [showToast, t]);

  const refresh = useCallback(() => {
    setIsRefreshing(true);
    progress.setValue(0);
    Animated.timing(progress, { toValue: 1, duration: 900, useNativeDriver: false }).start(() => {
      setIsRefreshing(false);
      checkConnection();
    });
  }, [checkConnection, progress]);

  useEffect(() => {
    if (Platform.OS !== 'web' || typeof window === 'undefined') return;

    const updateOnline = () => setIsOffline(!navigator.onLine);
    updateOnline();
    window.addEventListener('online', updateOnline);
    window.addEventListener('offline', updateOnline);

    const onBeforeUnload = () => {
      try {
        window.localStorage.setItem('casa_capitao_refreshing', '1');
      } catch {
        // localStorage may be unavailable in private contexts.
      }
    };
    window.addEventListener('beforeunload', onBeforeUnload);

    try {
      if (window.localStorage.getItem('casa_capitao_refreshing')) {
        window.localStorage.removeItem('casa_capitao_refreshing');
        setIsRefreshing(true);
        progress.setValue(0);
        Animated.timing(progress, { toValue: 1, duration: 700, useNativeDriver: false }).start(
          () => {
            setIsRefreshing(false);
            showToast('success', t('feedback.updated'));
          },
        );
      }
    } catch {
      // Ignore storage errors.
    }

    return () => {
      window.removeEventListener('online', updateOnline);
      window.removeEventListener('offline', updateOnline);
      window.removeEventListener('beforeunload', onBeforeUnload);
    };
  }, [progress, showToast, t]);

  const width = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View pointerEvents="box-none" style={styles.layer}>
      {isRefreshing && (
        <View style={styles.refresh} accessibilityRole="progressbar">
          <View style={styles.refreshRow}>
            <Ionicons name="sync" size={16} color={colors.primary} />
            <Text style={styles.refreshText}>{t('feedback.refreshing')}</Text>
          </View>
          <View style={styles.track}>
            <Animated.View style={[styles.progress, { width }]} />
          </View>
        </View>
      )}

      {isOffline && (
        <View style={styles.offline} accessibilityRole="alert">
          <Ionicons name="cloud-offline" size={18} color={colors.white} />
          <Text style={styles.offlineText}>{t('feedback.offline')}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={refresh} accessibilityRole="button">
            <Text style={styles.retryText}>{t('feedback.retry')}</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  layer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 900,
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    gap: spacing.sm,
  },
  refresh: {
    width: '100%',
    maxWidth: 520,
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    padding: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  refreshRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.xs,
  },
  refreshText: {
    ...typography.caption,
    color: colors.text,
  },
  track: {
    height: 3,
    backgroundColor: colors.grayLight,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  progress: {
    height: 3,
    backgroundColor: colors.primary,
  },
  offline: {
    width: '100%',
    maxWidth: 520,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.warning,
    borderRadius: borderRadius.md,
    padding: spacing.md,
  },
  offlineText: {
    ...typography.bodySmall,
    flex: 1,
    color: colors.white,
    fontWeight: '600',
  },
  retryButton: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.7)',
    borderRadius: borderRadius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  retryText: {
    ...typography.caption,
    color: colors.white,
    fontWeight: '700',
  },
});
