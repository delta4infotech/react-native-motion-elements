import { useColorScheme } from '@/hooks/use-color-scheme';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface EdgeBlurGradientsProps {
  disableTop?: boolean;
  disableBottom?: boolean;
  bottomHeight?: number;
}

export function EdgeBlurGradients({ disableTop, disableBottom, bottomHeight = 60 }: EdgeBlurGradientsProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const insets = useSafeAreaInsets();

  return (
    <>
      {/* Top blur gradient */}
      {!disableTop && (
        <BlurView intensity={50} tint={isDark ? 'dark' : 'light'} style={[styles.topBlur, { height: 60 + insets.top }]}>
          <LinearGradient
            colors={[
              isDark ? 'rgba(0, 0, 0, 1)' : 'rgba(255, 255, 255, 1)',
              isDark ? 'rgba(0, 0, 0, 0.6)' : 'rgba(255, 255, 255, 0.6)',
              isDark ? 'rgba(0, 0, 0, 0)' : 'rgba(255, 255, 255, 0)',
            ]}
            locations={[0, 0.5, 1]}
            style={styles.gradient}
          />
        </BlurView>
      )}

      {/* Bottom blur gradient */}
      {!disableBottom && (
        <BlurView intensity={20} tint={isDark ? 'dark' : 'light'} style={[styles.bottomBlur, { height: bottomHeight, bottom: 0}]}>
          <LinearGradient
            colors={[
              isDark ? 'rgba(0, 0, 0, 0)' : 'rgba(255, 255, 255, 0)',
              isDark ? 'rgba(0, 0, 0, 0.6)' : 'rgba(255, 255, 255, 0.6)',
              isDark ? 'rgba(0, 0, 0, 1)' : 'rgba(255, 255, 255, 1)',
            ]}
            locations={[0, 0.5, 1]}
            style={styles.gradient}
          />
        </BlurView>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  topBlur: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 2,
    pointerEvents: 'none',
  },
  bottomBlur: {
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: 2,
    pointerEvents: 'none',
  },
  gradient: {
    flex: 1,
  },
});
