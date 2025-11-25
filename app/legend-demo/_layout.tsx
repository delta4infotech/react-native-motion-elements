import { Tabs, router } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AnimatedTabBar } from '@/components/animated-tab-bar';
import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const CustomHeader = ({ title, iconName }: { title: string; iconName: any }) => {
  const colorScheme = useColorScheme();

  return (
    <View style={[
      styles.headerContainer,
      {
        backgroundColor: Colors[colorScheme ?? 'light'].background,
        borderBottomColor: Colors[colorScheme ?? 'light'].border,
      }
    ]}>
      <Pressable
        onPress={() => router.push('/')}
        style={styles.backButton}
      >
        <IconSymbol
          name="chevron.left"
          size={24}
          color={Colors[colorScheme ?? 'light'].icon}
        />
      </Pressable>
      <View style={styles.headerContent}>
        <IconSymbol
          name={iconName}
          size={24}
          color={Colors[colorScheme ?? 'light'].icon}
        />
        <Text style={[styles.headerTitle, { color: Colors[colorScheme ?? 'light'].text }]}>
          {title}
        </Text>
      </View>
    </View>
  );
};

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      tabBar={(props) => <AnimatedTabBar {...props} />}
      initialRouteName="index"
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: true,
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Live',
          header: () => <CustomHeader title="Live" iconName="dot.radiowaves.left.and.right" />,
        }}
      />
      <Tabs.Screen
        name="index"
        options={{
          title: 'Inbox',
          headerShown: false,
          header: () => <CustomHeader title="Inbox" iconName="tray.fill" />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          header: () => <CustomHeader title="Settings" iconName="gearshape.fill" />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 50,
    paddingBottom: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
  },
  backButton: {
    padding: 8,
    marginRight: 4,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '600',
    letterSpacing: -0.4,
  },
});
