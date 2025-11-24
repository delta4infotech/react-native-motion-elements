import React from 'react';
import { StyleSheet, ScrollView, Platform } from 'react-native';
import { createNativeBottomTabNavigator } from '@react-navigation/bottom-tabs/unstable';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColorScheme } from '@/hooks/use-color-scheme';

const NativeTabs = createNativeBottomTabNavigator();

// Import the icon at the top level
const iconImage = require('@/assets/images/icon.png');

// Helper to create cross-platform icon config
const createTabIcon = (iosSymbol: string) => {
  if (Platform.OS === 'ios') {
    return { sfSymbolName: iosSymbol };
  }
  // For Android, we need to use image sources (PNG files)
  // Since XML drawables can't be used with require() in Expo,
  // we'll use a fallback PNG image
  return { imageSource: iconImage };
};

function HomeTab() {
  return (
    <ScrollView style={styles.tabContainer}>
      <ThemedView style={styles.tabContent}>
        <ThemedView style={styles.badge}>
          <IconSymbol name="tray.fill" size={60} color="#34C759" />
        </ThemedView>

        <ThemedText type="title" style={styles.tabTitle}>
          Inbox
        </ThemedText>

        <ThemedText style={styles.tabSubtitle}>
          You're viewing a {Platform.OS === 'ios' ? 'UITabBarController' : 'BottomNavigationView'}
        </ThemedText>

        <ThemedView style={styles.platformNote}>
          <ThemedText style={styles.platformNoteTitle}>
            {Platform.OS === 'ios' ? '🍎 iOS Icons' : '🤖 Android Icons'}
          </ThemedText>
          <ThemedText style={styles.platformNoteDetail}>
            {Platform.OS === 'ios'
              ? 'Using SF Symbols: "tray.fill", "chart.line.uptrend.xyaxis", "gearshape.fill"'
              : 'Demo uses PNG fallback. XML icons in /temp would go in android/app/src/main/res/drawable/'}
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.infoCard}>
          <ThemedText type="subtitle" style={styles.cardTitle}>
            🎯 True Native Performance
          </ThemedText>
          <ThemedText style={styles.cardText}>
            This tab bar is rendered using native platform components, not JavaScript. Notice the
            smooth native animations and platform-specific styling.
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.featureSection}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Native Features
          </ThemedText>
          <ThemedView style={styles.featureList}>
            <ThemedText style={styles.featureItem}>
              ✓ Platform-native animations
            </ThemedText>
            <ThemedText style={styles.featureItem}>
              ✓ Automatic haptic feedback
            </ThemedText>
            <ThemedText style={styles.featureItem}>
              ✓ {Platform.OS === 'ios' ? 'iOS blur effects' : 'Material Design theming'}
            </ThemedText>
            <ThemedText style={styles.featureItem}>
              ✓ Scroll-to-top on re-tap
            </ThemedText>
          </ThemedView>
        </ThemedView>

        <ThemedView style={styles.codeSection}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Icon Mapping
          </ThemedText>
          <ThemedView style={styles.iconMapping}>
            <ThemedText style={styles.mappingRow}>
              📥 Inbox → iOS: <ThemedText style={styles.mappingCode}>tray.fill</ThemedText>
            </ThemedText>
            <ThemedText style={styles.mappingRow}>
              📈 Trends → iOS: <ThemedText style={styles.mappingCode}>chart.line.uptrend.xyaxis</ThemedText>
            </ThemedText>
            <ThemedText style={styles.mappingRow}>
              ⚙️ Settings → iOS: <ThemedText style={styles.mappingCode}>gearshape.fill</ThemedText>
            </ThemedText>
          </ThemedView>
          <ThemedView style={styles.codeBlock}>
            <ThemedText style={styles.codeComment}>// Your XML icons from /temp:</ThemedText>
            <ThemedText style={styles.codeText}>
              inbox_24px.xml{'\n'}online_prediction_24px.xml{'\n'}settings_24px.xml
            </ThemedText>
            <ThemedText style={styles.codeComment}>{'\n'}// For Android native folder:</ThemedText>
            <ThemedText style={styles.codeText}>
              android/app/src/main/res/drawable/
            </ThemedText>
          </ThemedView>
          <ThemedText style={styles.codeNote}>
            For Expo: Run 'npx expo prebuild' to generate native folders, then add XML icons to drawable folder.
          </ThemedText>
        </ThemedView>
      </ThemedView>
    </ScrollView>
  );
}

function SearchTab() {
  return (
    <ScrollView style={styles.tabContainer}>
      <ThemedView style={styles.tabContent}>
        <ThemedView style={styles.badge}>
          <IconSymbol name="chart.line.uptrend.xyaxis" size={60} color="#007AFF" />
        </ThemedView>

        <ThemedText type="title" style={styles.tabTitle}>
          Trends
        </ThemedText>

        <ThemedText style={styles.tabSubtitle}>
          Analytics and predictions
        </ThemedText>

        <ThemedView style={styles.infoCard}>
          <ThemedText style={styles.cardText}>
            On iOS 18+, native tabs can integrate with the system search field. The tab bar
            automatically adjusts to accommodate the search UI.
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.demoBox}>
          <ThemedText type="subtitle" style={styles.demoTitle}>
            Try This
          </ThemedText>
          <ThemedText style={styles.demoText}>
            • Tap this tab again - notice the scroll-to-top behavior{'\n'}
            • Switch tabs - see the native transition animations{'\n'}
            • On iOS, pull down to reveal the native search bar
          </ThemedText>
        </ThemedView>
      </ThemedView>
    </ScrollView>
  );
}

function ProfileTab() {
  return (
    <ScrollView style={styles.tabContainer}>
      <ThemedView style={styles.tabContent}>
        <ThemedView style={styles.badge}>
          <IconSymbol name="gearshape.fill" size={60} color="#FF9500" />
        </ThemedView>

        <ThemedText type="title" style={styles.tabTitle}>
          Settings
        </ThemedText>

        <ThemedText style={styles.tabSubtitle}>
          With native badge support (3)
        </ThemedText>

        <ThemedView style={styles.infoCard}>
          <ThemedText style={styles.cardText}>
            Notice the "3" badge on this tab? That's rendered using native iOS/Android badge APIs,
            not a custom JavaScript overlay.
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.comparisonCard}>
          <ThemedText type="subtitle" style={styles.comparisonTitle}>
            vs Custom Tabs
          </ThemedText>
          <ThemedView style={styles.comparisonTable}>
            <ThemedText style={styles.comparisonRow}>
              🎨 Icon flexibility: <ThemedText style={styles.winner}>Custom wins</ThemedText>
            </ThemedText>
            <ThemedText style={styles.comparisonRow}>
              ⚡ Performance: <ThemedText style={styles.winner}>Native wins</ThemedText>
            </ThemedText>
            <ThemedText style={styles.comparisonRow}>
              🎯 Platform feel: <ThemedText style={styles.winner}>Native wins</ThemedText>
            </ThemedText>
            <ThemedText style={styles.comparisonRow}>
              🌐 Web support: <ThemedText style={styles.winner}>Custom wins</ThemedText>
            </ThemedText>
            <ThemedText style={styles.comparisonRow}>
              ✨ Animations: <ThemedText style={styles.winner}>Custom wins</ThemedText>
            </ThemedText>
          </ThemedView>
          <ThemedText style={styles.comparisonNote}>
            Native tabs work on both platforms but require different formats: iOS uses SF Symbol names, Android uses image files. Custom tabs can use the same React components everywhere.
          </ThemedText>
        </ThemedView>
      </ThemedView>
    </ScrollView>
  );
}

export default function NativeTabsDemo() {
  const colorScheme = useColorScheme();

  // Check if platform is supported
  if (Platform.OS !== 'ios' && Platform.OS !== 'android') {
    return (
      <ScrollView style={styles.tabContainer}>
        <ThemedView style={styles.tabContent}>
          <ThemedText type="title" style={styles.tabTitle}>
            Platform Not Supported
          </ThemedText>
          <ThemedText style={styles.tabSubtitle}>
            Native tabs only work on iOS and Android. Current platform: {Platform.OS}
          </ThemedText>
        </ThemedView>
      </ScrollView>
    );
  }

  return (
    <NativeTabs.Navigator
      screenOptions={{
        tabBarActiveTintColor: colorScheme === 'dark' ? '#0A84FF' : '#007AFF',
        headerShown: true,
        headerLargeTitle: Platform.OS === 'ios',
      }}
    >
      <NativeTabs.Screen
        name="Home"
        component={HomeTab}
        options={{
          title: 'Inbox',
          ...(Platform.OS === 'ios' && {
            tabBarIcon: { sfSymbolName: 'tray.fill' },
          }),
        }}
      />
      <NativeTabs.Screen
        name="Search"
        component={SearchTab}
        options={{
          title: 'Trends',
          ...(Platform.OS === 'ios' && {
            tabBarIcon: { sfSymbolName: 'chart.line.uptrend.xyaxis' },
          }),
        }}
      />
      <NativeTabs.Screen
        name="Profile"
        component={ProfileTab}
        options={{
          title: 'Settings',
          tabBarBadge: 3,
          ...(Platform.OS === 'ios' && {
            tabBarIcon: { sfSymbolName: 'gearshape.fill' },
          }),
        }}
      />
    </NativeTabs.Navigator>
  );
}

const styles = StyleSheet.create({
  tabContainer: {
    flex: 1,
  },
  tabContent: {
    padding: 20,
    paddingTop: 20,
    gap: 20,
  },
  badge: {
    alignItems: 'center',
    marginVertical: 20,
  },
  tabTitle: {
    textAlign: 'center',
    fontSize: 28,
  },
  tabSubtitle: {
    textAlign: 'center',
    fontSize: 16,
    opacity: 0.7,
  },
  platformNote: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 122, 255, 0.1)',
    marginTop: 12,
    gap: 8,
  },
  platformNoteTitle: {
    fontSize: 15,
    textAlign: 'center',
    fontWeight: '600',
    opacity: 0.9,
  },
  platformNoteDetail: {
    fontSize: 13,
    textAlign: 'center',
    opacity: 0.7,
    lineHeight: 18,
  },
  infoCard: {
    padding: 20,
    borderRadius: 16,
    backgroundColor: 'rgba(0, 122, 255, 0.08)',
    gap: 12,
  },
  cardTitle: {
    fontSize: 18,
    marginBottom: 8,
  },
  cardText: {
    fontSize: 15,
    opacity: 0.8,
    lineHeight: 22,
  },
  featureSection: {
    gap: 12,
  },
  sectionTitle: {
    fontSize: 18,
  },
  featureList: {
    gap: 10,
  },
  featureItem: {
    fontSize: 15,
    opacity: 0.8,
    paddingLeft: 8,
  },
  codeSection: {
    gap: 12,
  },
  iconMapping: {
    backgroundColor: 'rgba(52, 199, 89, 0.08)',
    padding: 16,
    borderRadius: 12,
    gap: 10,
  },
  mappingRow: {
    fontSize: 14,
    opacity: 0.8,
  },
  mappingCode: {
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    fontSize: 13,
    opacity: 0.9,
    fontWeight: '600',
  },
  codeBlock: {
    backgroundColor: 'rgba(128, 128, 128, 0.1)',
    padding: 16,
    borderRadius: 12,
    gap: 4,
  },
  codeComment: {
    fontSize: 13,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    opacity: 0.6,
    fontStyle: 'italic',
  },
  codeText: {
    fontSize: 13,
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    opacity: 0.9,
  },
  codeNote: {
    fontSize: 12,
    opacity: 0.6,
    lineHeight: 16,
    fontStyle: 'italic',
  },
  demoBox: {
    padding: 20,
    borderRadius: 16,
    backgroundColor: 'rgba(52, 199, 89, 0.08)',
    gap: 12,
  },
  demoTitle: {
    fontSize: 18,
    color: '#34C759',
  },
  demoText: {
    fontSize: 14,
    opacity: 0.8,
    lineHeight: 20,
  },
  comparisonCard: {
    padding: 20,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 149, 0, 0.08)',
    gap: 12,
  },
  comparisonTitle: {
    fontSize: 18,
    color: '#FF9500',
    marginBottom: 8,
  },
  comparisonTable: {
    gap: 8,
  },
  comparisonRow: {
    fontSize: 14,
    opacity: 0.8,
    paddingVertical: 4,
  },
  winner: {
    fontWeight: '700',
    opacity: 1,
  },
  comparisonNote: {
    fontSize: 12,
    opacity: 0.6,
    marginTop: 12,
    fontStyle: 'italic',
    lineHeight: 16,
  },
});
