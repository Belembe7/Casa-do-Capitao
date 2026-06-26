import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, StyleSheet, Text } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppNavigator } from './src/navigation/AppNavigator';
import { initI18n } from './src/i18n';
import { AppFeedbackLayer } from './src/feedback/AppFeedbackLayer';
import { ToastProvider } from './src/feedback/ToastContext';
import { ToastViewport } from './src/feedback/ToastViewport';
import { Skeleton } from './src/components';
import { colors, spacing, typography } from './src/theme';

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    initI18n().finally(() => setReady(true));
  }, []);

  if (!ready) {
    return (
      <View style={styles.loading}>
        <View style={styles.loadingMark}>
          <ActivityIndicator size="large" color={colors.white} />
        </View>
        <Text style={styles.loadingTitle}>Casa do Capitao</Text>
        <Text style={styles.loadingText}>A carregar conteúdo...</Text>
        <View style={styles.skeletonGroup}>
          <Skeleton height={130} radius={18} />
          <Skeleton width="78%" height={18} />
          <Skeleton width="54%" height={18} />
        </View>
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <ToastProvider>
        <StatusBar style="light" />
        <View style={styles.appShell}>
          <AppNavigator />
          <ToastViewport />
          <AppFeedbackLayer />
        </View>
      </ToastProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
    padding: spacing.xl,
  },
  loadingMark: {
    width: 76,
    height: 76,
    borderRadius: 38,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    marginBottom: spacing.md,
  },
  loadingTitle: {
    ...typography.h2,
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  loadingText: {
    ...typography.bodySmall,
    color: colors.textLight,
    marginBottom: spacing.lg,
  },
  skeletonGroup: {
    width: '100%',
    maxWidth: 420,
    gap: spacing.sm,
  },
  appShell: {
    flex: 1,
  },
});
