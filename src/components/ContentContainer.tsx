import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { maxContentWidth } from '../theme';

interface ContentContainerProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

/** Centraliza conteúdo em ecrãs web com largura máxima */
export const ContentContainer: React.FC<ContentContainerProps> = ({
  children,
  style,
}) => <View style={[styles.container, style]}>{children}</View>;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    maxWidth: maxContentWidth,
    alignSelf: 'center',
  },
});
