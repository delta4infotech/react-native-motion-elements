import React, { useEffect } from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
  Easing,
} from 'react-native-reanimated';

type AnimationType = 'spring' | 'timing';

interface FadeInProps {
  /** Content to animate */
  children: React.ReactNode;
  /** Delay before animation starts in ms (default: 0) */
  delay?: number;
  /** Animation duration in ms for timing animations (default: 300) */
  duration?: number;
  /** Starting opacity (default: 0) */
  fromOpacity?: number;
  /** Ending opacity (default: 1) */
  toOpacity?: number;
  /** Starting translateY (default: 12) */
  fromY?: number;
  /** Ending translateY (default: 0) */
  toY?: number;
  /** Starting scale (default: 0.97) */
  fromScale?: number;
  /** Ending scale (default: 1) */
  toScale?: number;
  /** Animation type for transform (default: 'spring') */
  animationType?: AnimationType;
  /** Spring damping (default: 18) */
  damping?: number;
  /** Spring stiffness (default: 100) */
  stiffness?: number;
  /** Additional style */
  style?: ViewStyle;
  /** Whether to animate (set false to show immediately) */
  animate?: boolean;
}

export function FadeIn({
  children,
  delay = 0,
  duration = 300,
  fromOpacity = 0,
  toOpacity = 1,
  fromY = 12,
  toY = 0,
  fromScale = 0.97,
  toScale = 1,
  animationType = 'spring',
  damping = 18,
  stiffness = 100,
  style,
  animate = true,
}: FadeInProps) {
  const opacity = useSharedValue(animate ? fromOpacity : toOpacity);
  const translateY = useSharedValue(animate ? fromY : toY);
  const scale = useSharedValue(animate ? fromScale : toScale);

  useEffect(() => {
    if (animate) {
      // Opacity always uses timing for smooth fade
      opacity.value = withDelay(
        delay,
        withTiming(toOpacity, {
          duration,
          easing: Easing.out(Easing.ease),
        })
      );

      // Transform uses spring or timing based on prop
      if (animationType === 'spring') {
        translateY.value = withDelay(
          delay,
          withSpring(toY, { damping, stiffness })
        );
        scale.value = withDelay(
          delay,
          withSpring(toScale, { damping, stiffness })
        );
      } else {
        translateY.value = withDelay(
          delay,
          withTiming(toY, { duration })
        );
        scale.value = withDelay(
          delay,
          withTiming(toScale, { duration })
        );
      }
    }
  }, [animate]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [
      { translateY: translateY.value },
      { scale: scale.value },
    ],
  }));

  return (
    <Animated.View style={[styles.container, style, animatedStyle]}>
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    // No default styles needed
  },
});
