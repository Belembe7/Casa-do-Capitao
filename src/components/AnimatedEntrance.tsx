import React, { useEffect, useRef } from 'react';
import { Animated, ViewStyle } from 'react-native';

type Direction = 'up' | 'left' | 'right' | 'fade';

interface AnimatedEntranceProps {
  children: React.ReactNode;
  delay?: number;
  direction?: Direction;
  style?: ViewStyle;
}

const offset = {
  up: { x: 0, y: 20 },
  left: { x: -24, y: 0 },
  right: { x: 24, y: 0 },
  fade: { x: 0, y: 0 },
};

export const AnimatedEntrance: React.FC<AnimatedEntranceProps> = ({
  children,
  delay = 0,
  direction = 'up',
  style,
}) => {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateX = useRef(new Animated.Value(offset[direction].x)).current;
  const translateY = useRef(new Animated.Value(offset[direction].y)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 420, delay, useNativeDriver: true }),
      Animated.timing(translateX, { toValue: 0, duration: 420, delay, useNativeDriver: true }),
      Animated.timing(translateY, { toValue: 0, duration: 420, delay, useNativeDriver: true }),
    ]).start();
  }, [delay, opacity, translateX, translateY]);

  return (
    <Animated.View style={[style, { opacity, transform: [{ translateX }, { translateY }] }]}>
      {children}
    </Animated.View>
  );
};
