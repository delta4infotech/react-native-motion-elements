import InboxIcon from '@/components/icons/inbox';
import RadioIcon from '@/components/icons/radio';
import SettingsIcon from '@/components/icons/settings';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import React from 'react';
import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const TAB_BAR_HEIGHT = 60;
const ICON_SIZE = 24;
const ACTIVE_PILL_WIDTH = 100; // Width of the pill background when active

export function AnimatedTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const colorScheme = useColorScheme();
  const backgroundColor = colorScheme === 'dark' ? '#000000' : '#ffffff';
  const activeBgColor = colorScheme === 'dark' ? '#ffffff' : '#000000';
  const { width: screenWidth } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  // Shared value for sliding background position
  const slidePosition = useSharedValue(state.index);

  // Update position when active tab changes
  React.useEffect(() => {
    slidePosition.value = withSpring(state.index, {
      damping: 20,
      stiffness: 150,
      mass: 0.5,
    });
  }, [state.index]);

  // Calculate tab positions outside worklet
  const tabCount = state.routes.length;
  const tabWidth = screenWidth / tabCount;
  const centerOffset = (tabWidth - ACTIVE_PILL_WIDTH) / 2;

  const inputRange = Array.from({ length: tabCount }, (_, i) => i);
  const outputRange = Array.from({ length: tabCount }, (_, i) => i * tabWidth + centerOffset);

  // Animated background style - slides horizontally
  const slidingBackgroundStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateX: interpolate(
            slidePosition.value,
            inputRange,
            outputRange,
            Extrapolation.CLAMP
          ),
        },
      ],
    };
  });

  return (
    <View style={[styles.safeAreaContainer, { backgroundColor, paddingBottom: insets.bottom }]}>
      <View style={styles.tabBar}>
        {/* Sliding background pill */}
        <Animated.View style={[styles.slidingBackground, slidingBackgroundStyle]}>
          <View style={[styles.pillBackground, { backgroundColor: activeBgColor }]} />
        </Animated.View>

        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label = options.tabBarLabel ?? options.title ?? route.name;
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <TabBarItem
              key={route.key}
              route={route}
              isFocused={isFocused}
              label={label as string}
              onPress={onPress}
              options={options}
            />
          );
        })}
      </View>
    </View>
  );
}

interface TabBarItemProps {
  route: any;
  isFocused: boolean;
  label: string;
  onPress: () => void;
  options: any;
}

function TabBarItem({ route, isFocused, label, onPress, options }: TabBarItemProps) {
  const colorScheme = useColorScheme();
  const activeIconColor = colorScheme === 'dark' ? '#000000' : '#ffffff';
  const inactiveIconColor = colorScheme === 'dark' ? '#666666' : '#999999';

  // Shared values for animations
  const animationProgress = useSharedValue(isFocused ? 1 : 0);

  // Animate when tab becomes active/inactive
  React.useEffect(() => {
    animationProgress.value = withSpring(isFocused ? 1 : 0, {
      damping: 20,
      stiffness: 150,
      mass: 0.5,
    });
  }, [isFocused]);

  // Get the appropriate icon component based on route name
  const getIcon = () => {
    const iconProps = {
      width: ICON_SIZE,
      height: ICON_SIZE,
      stroke: isFocused ? activeIconColor : inactiveIconColor,
    };

    switch (route.name) {
      case 'explore':
        return <RadioIcon {...iconProps} />;
      case 'index':
        return <InboxIcon {...iconProps} />;
      case 'settings':
      case 'animations':
        return <SettingsIcon {...iconProps} />;
      default:
        return <InboxIcon {...iconProps} />;
    }
  };

  // Animated text - fade in with subtle slide from right
  const textStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      animationProgress.value,
      [0, 0.5, 1],
      [0, 0, 1],
      Extrapolation.CLAMP
    );

    const translateX = interpolate(
      animationProgress.value,
      [0, 1],
      [5, 0],
      Extrapolation.CLAMP
    );

    return {
      opacity,
      transform: [{ translateX }],
    };
  });

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={isFocused ? { selected: true } : {}}
      accessibilityLabel={options.tabBarAccessibilityLabel}
      onPress={onPress}
      style={styles.tabButton}
    >
      <View style={styles.tabContainer}>
        {/* Icon */}
        <View style={styles.iconWrapper}>
          {getIcon()}
        </View>

        {/* Text - always present, fades in/out with subtle slide */}
        <Animated.Text
          style={[
            styles.label,
            textStyle,
            {
              color: activeIconColor,
            },
          ]}
        >
          {isFocused ? label : ''}
        </Animated.Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safeAreaContainer: {
    // elevation: 8,
    // shadowColor: '#000000',
    // shadowOffset: { width: 0, height: -2 },
    // shadowOpacity: 0.1,
    // shadowRadius: 8,

  },
  tabBar: {
    position: 'relative',
    flexDirection: 'row',
    height: TAB_BAR_HEIGHT,
    paddingVertical: 5,
    alignItems: 'center',
    
  },
  slidingBackground: {
    position: 'absolute',
    left: 0,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 0,
  },
  pillBackground: {
    width: ACTIVE_PILL_WIDTH,
    height: 50,
    borderRadius: 25,
    // shadowColor: '#000000',
    // shadowOffset: { width: 0, height: 2 },
    // shadowOpacity: 0.1,
    // shadowRadius: 4,
    // elevation: 3,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  tabContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    height: 50,
  },
  iconWrapper: {
    zIndex: 1,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    zIndex: 1,
  },
});
