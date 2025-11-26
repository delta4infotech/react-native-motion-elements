import { BlurView } from 'expo-blur';
import React, { useEffect } from 'react';
import { Platform, StyleSheet, View, ViewStyle } from 'react-native';
import Animated, {
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

const AnimatedBlurView = Animated.createAnimatedComponent(BlurView);

interface AnimatedBlurProps {
  /** Content to wrap with blur effect */
  children: React.ReactNode;
  /** Starting blur intensity (default: 25) */
  from?: number;
  /** Ending blur intensity (default: 0) */
  to?: number;
  /** Animation duration in ms (default: 400) */
  duration?: number;
  /** Delay before animation starts in ms (default: 0) */
  delay?: number;
  /** Blur tint - 'light', 'dark', or 'default' */
  tint?: 'light' | 'dark' | 'default';
  /** Style for the blur container */
  style?: ViewStyle;
  /** Whether to animate from->to (false = instant, responds to 'to' changes) */
  animate?: boolean;
}

/**
 * AnimatedBlur - Cross-platform animated blur overlay
 *
 * On iOS: Uses native BlurView with animated intensity
 * On Android: Uses semi-transparent overlay (BlurView experimental mode has issues)
 *
 * The blur appears as an OVERLAY on top of the children content.
 */
export function AnimatedBlur({
  children,
  from = 25,
  to = 0,
  duration = 400,
  delay = 0,
  tint = 'default',
  style,
  animate = true,
}: AnimatedBlurProps) {
  const blurIntensity = useSharedValue(animate ? from : to);

  useEffect(() => {
    if (animate) {
      // Animate from -> to on mount
      blurIntensity.value = withDelay(
        delay,
        withTiming(to, { duration })
      );
    } else {
      // Instant change when animate=false, responds to 'to' changes
      blurIntensity.value = withTiming(to, { duration: 300 });
    }
  }, [animate, to, duration, delay]);

  const animatedProps = useAnimatedProps(() => ({
    intensity: blurIntensity.value,
  }));

  // For Android, use animated opacity on a semi-transparent overlay
  const androidOverlayStyle = useAnimatedStyle(() => {
    // Map blur intensity (0-100) to opacity (0-0.7)
    const opacity = (blurIntensity.value / 100) * 0.7;
    return {
      opacity,
    };
  });

  // Determine overlay color based on tint
  const getOverlayColor = () => {
    switch (tint) {
      case 'dark':
        return 'rgba(0, 0, 0, 1)';
      case 'light':
        return 'rgba(255, 255, 255, 1)';
      default:
        return 'rgba(128, 128, 128, 1)';
    }
  };

  if (Platform.OS === 'android') {
    // Android: Use semi-transparent overlay instead of blur
    return (
      <View style={[styles.container, style]}>
        {children}
        <Animated.View
          style={[
            styles.androidOverlay,
            { backgroundColor: getOverlayColor() },
            androidOverlayStyle,
          ]}
          pointerEvents="none"
        />
      </View>
    );
  }

  // iOS: Use native BlurView as overlay
  return (
    <View style={[styles.container, style]}>
      {children}
      <AnimatedBlurView
        tint={tint}
        animatedProps={animatedProps}
        style={styles.blurOverlay}
        pointerEvents="none"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  blurOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  androidOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
});
