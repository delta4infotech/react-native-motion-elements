import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, View } from 'react-native';

interface EdgeFadeProps {
  /** Show fade at the top edge */
  top?: boolean;
  /** Show fade at the bottom edge */
  bottom?: boolean;
  /** Show fade at the left edge */
  left?: boolean;
  /** Show fade at the right edge */
  right?: boolean;
  /** Height for top/bottom fades (default: 60) */
  height?: number;
  /** Width for left/right fades (default: 60) */
  width?: number;
  /** Custom background color (defaults to theme background) */
  color?: string;
  /** Z-index for the fade elements (default: 10) */
  zIndex?: number;
}

export function EdgeFade({
  top = false,
  bottom = false,
  left = false,
  right = false,
  height = 60,
  width = 60,
  color,
  zIndex = 10,
}: EdgeFadeProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const backgroundColor = color ?? Colors[colorScheme].background;

  // Create color stops for the gradient
  const solidColor = backgroundColor;
  const transparentColor = backgroundColor.startsWith('#')
    ? `${backgroundColor}00`
    : backgroundColor.replace(/rgba?\(([^)]+)\)/, (_, values) => {
        const parts = values.split(',').map((s: string) => s.trim());
        if (parts.length === 3) {
          return `rgba(${parts[0]}, ${parts[1]}, ${parts[2]}, 0)`;
        }
        return `rgba(${parts[0]}, ${parts[1]}, ${parts[2]}, 0)`;
      });

  return (
    <>
      {/* Top fade */}
      {top && (
        <View style={[styles.top, { height, zIndex }]} pointerEvents="none">
          <LinearGradient
            colors={[solidColor, transparentColor]}
            locations={[0, 1]}
            style={styles.gradient}
          />
        </View>
      )}

      {/* Bottom fade */}
      {bottom && (
        <View style={[styles.bottom, { height, zIndex }]} pointerEvents="none">
          <LinearGradient
            colors={[transparentColor, solidColor]}
            locations={[0, 1]}
            style={styles.gradient}
          />
        </View>
      )}

      {/* Left fade */}
      {left && (
        <View style={[styles.left, { width, zIndex }]} pointerEvents="none">
          <LinearGradient
            colors={[solidColor, transparentColor]}
            locations={[0, 1]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.gradient}
          />
        </View>
      )}

      {/* Right fade */}
      {right && (
        <View style={[styles.right, { width, zIndex }]} pointerEvents="none">
          <LinearGradient
            colors={[transparentColor, solidColor]}
            locations={[0, 1]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.gradient}
          />
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  top: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  bottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  left: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
  },
  right: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: 0,
  },
  gradient: {
    flex: 1,
  },
});
