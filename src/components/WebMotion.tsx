import React from 'react';
import { Platform, View, ViewStyle } from 'react-native';
import { motion } from 'framer-motion';

interface WebMotionProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

export const WebMotion: React.FC<WebMotionProps> = ({ children, style }) => {
  if (Platform.OS !== 'web') {
    return <View style={style}>{children}</View>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.42, ease: 'easeOut' }}
      style={style as React.CSSProperties}
    >
      {children}
    </motion.div>
  );
};
