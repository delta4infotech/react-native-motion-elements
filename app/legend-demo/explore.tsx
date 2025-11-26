import { Ionicons } from '@expo/vector-icons';
import BottomSheet, { BottomSheetBackdrop, BottomSheetView } from '@gorhom/bottom-sheet';
import { useFocusEffect } from 'expo-router';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  FadeIn,
  FadeOut,
  LinearTransition,
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import CountryFlag from 'react-native-country-flag';

import { BlurView } from 'expo-blur';
import { EdgeFade } from '@/components/edge-fade';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const AnimatedBlurView = Animated.createAnimatedComponent(BlurView);
const isIOS = Platform.OS === 'ios';

// ============================================================================
// Types
// ============================================================================

type DeviceType = 'mobile' | 'desktop' | 'tablet';

interface Visitor {
  id: string;
  name: string;
  initials: string;
  avatarColor: string;
  countryCode: string;
  countryName: string;
  currentPage: string;
  sessionDuration: number;
  pagesViewed: number;
  joinedAt: number;
  device: DeviceType;
}

// ============================================================================
// Mock Data
// ============================================================================

const COUNTRY_DATA = [
  { code: 'US', name: 'United States' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'DE', name: 'Germany' },
  { code: 'JP', name: 'Japan' },
  { code: 'FR', name: 'France' },
  { code: 'BR', name: 'Brazil' },
  { code: 'IN', name: 'India' },
  { code: 'AU', name: 'Australia' },
  { code: 'CA', name: 'Canada' },
  { code: 'ES', name: 'Spain' },
  { code: 'IT', name: 'Italy' },
  { code: 'NL', name: 'Netherlands' },
  { code: 'SE', name: 'Sweden' },
  { code: 'KR', name: 'South Korea' },
  { code: 'MX', name: 'Mexico' },
];

const FIRST_NAMES = [
  'Alex', 'Jordan', 'Taylor', 'Morgan', 'Casey',
  'Riley', 'Quinn', 'Avery', 'Charlie', 'Drew',
  'Sam', 'Jamie', 'Reese', 'Dakota', 'Blake',
];

const LAST_NAMES = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones',
  'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez',
];

const AVATAR_COLORS = [
  '#C0392B', '#8E44AD', '#2980B9', '#16A085', '#27AE60',
  '#D35400', '#7F8C8D', '#2C3E50', '#E74C3C', '#9B59B6',
];

const DEVICES: DeviceType[] = ['mobile', 'desktop', 'tablet'];

const DEVICE_ICONS: Record<DeviceType, string> = {
  mobile: 'phone-portrait-outline',
  desktop: 'desktop-outline',
  tablet: 'tablet-portrait-outline',
};

const PAGES = [
  '/dashboard',
  '/pricing',
  '/docs/getting-started',
  '/settings/profile',
  '/chat',
  '/analytics',
  '/integrations',
  '/team',
];

const generateVisitor = (): Visitor => {
  const country = COUNTRY_DATA[Math.floor(Math.random() * COUNTRY_DATA.length)];
  const firstName = FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)];
  const lastName = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)];
  const fullName = `${firstName} ${lastName}`;
  const initials = `${firstName[0]}${lastName[0]}`;

  return {
    id: `visitor-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    name: fullName,
    initials,
    avatarColor: AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)],
    countryCode: country.code,
    countryName: country.name,
    currentPage: PAGES[Math.floor(Math.random() * PAGES.length)],
    sessionDuration: Math.floor(Math.random() * 1800) + 30,
    pagesViewed: Math.floor(Math.random() * 12) + 1,
    joinedAt: Date.now() - Math.floor(Math.random() * 600000),
    device: DEVICES[Math.floor(Math.random() * DEVICES.length)],
  };
};

const generateInitialVisitors = (count: number): Visitor[] => {
  return Array.from({ length: count }, generateVisitor);
};

// ============================================================================
// Helper Functions
// ============================================================================

const formatDuration = (seconds: number): string => {
  if (seconds < 60) return `${seconds}s`;
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return secs > 0 ? `${mins}m ${secs}s` : `${mins}m`;
};

const formatTimeAgo = (timestamp: number): string => {
  const diff = Date.now() - timestamp;
  const seconds = Math.floor(diff / 1000);
  if (seconds < 60) return 'Just now';
  const mins = Math.floor(seconds / 60);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  return `${hours}h ago`;
};

// ============================================================================
// Custom Hook: useLiveVisitors
// ============================================================================

const useLiveVisitors = (initialCount = 10, refreshKey = 0) => {
  const [visitors, setVisitors] = useState<Visitor[]>(() =>
    generateInitialVisitors(initialCount)
  );

  // Reset visitors when refreshKey changes (tab focus)
  useEffect(() => {
    if (refreshKey > 0) {
      setVisitors(generateInitialVisitors(initialCount));
    }
  }, [refreshKey, initialCount]);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisitors(prev => {
        const action = Math.random();

        if (action < 0.5 && prev.length < 6) {
          // 50%: Add new visitor at top
          return [generateVisitor(), ...prev];
        } else if (prev.length > 4) {
          // Remove random visitor from anywhere
          const indexToRemove = Math.floor(Math.random() * prev.length);
          return prev.filter((_, i) => i !== indexToRemove);
        }
        return prev;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return visitors;
};

// ============================================================================
// Component: LiveIndicator (Pulsing Dot)
// ============================================================================

const LiveIndicator = () => {
  const pulseScale = useSharedValue(1);
  const pulseOpacity = useSharedValue(0.7);

  useEffect(() => {
    pulseScale.value = withRepeat(
      withSequence(
        withTiming(1.8, { duration: 1000 }),
        withTiming(1, { duration: 1000 })
      ),
      -1,
      false
    );
    pulseOpacity.value = withRepeat(
      withSequence(
        withTiming(0, { duration: 1000 }),
        withTiming(0.7, { duration: 1000 })
      ),
      -1,
      false
    );
  }, []);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
    opacity: pulseOpacity.value,
  }));

  return (
    <View style={styles.liveIndicatorContainer}>
      <Animated.View style={[styles.livePulseRing, pulseStyle]} />
      <View style={styles.liveDot} />
    </View>
  );
};

// ============================================================================
// Component: AnimatedCounter
// ============================================================================

const AnimatedCounter = ({ count, colorScheme }: { count: number; colorScheme: 'light' | 'dark' }) => {
  return (
    <View style={styles.counterContainer}>
      <Text style={[styles.counterNumber, { color: Colors[colorScheme].text }]}>
        {count}
      </Text>
      <Text style={[styles.counterLabel, { color: Colors[colorScheme].secondaryText }]}>
        online
      </Text>
    </View>
  );
};

// ============================================================================
// Component: LiveCounterHeader
// ============================================================================

const LiveCounterHeader = ({ count, colorScheme }: { count: number; colorScheme: 'light' | 'dark' }) => {
  return (
    <View style={[styles.header, { backgroundColor: Colors[colorScheme].background }]}>
      <View style={styles.headerLeft}>
        <LiveIndicator />
        <Text style={[styles.liveText, { color: Colors[colorScheme].text }]}>Live Visitors</Text>
      </View>
      <View style={styles.headerRight}>
        <AnimatedCounter count={count} colorScheme={colorScheme} />
      </View>
    </View>
  );
};

// ============================================================================
// Component: VisitorListItem
// ============================================================================

interface VisitorListItemProps {
  visitor: Visitor;
  index: number;
  onPress: (visitor: Visitor) => void;
  colorScheme: 'light' | 'dark';
}

const VisitorListItem = React.memo(({ visitor, index, onPress, colorScheme }: VisitorListItemProps) => {
  const cardBg = colorScheme === 'dark' ? '#1C1C1E' : '#F9F9F9';
  const blurTint = colorScheme === 'dark' ? 'dark' : 'light';
  const colors = Colors[colorScheme];

  // Blur animation for iOS: starts blurry, becomes clear
  const blurIntensity = useSharedValue(isIOS ? 15 : 0);

  useEffect(() => {
    if (isIOS) {
      const delay = Math.min(index * 40, 150);
      const timeout = setTimeout(() => {
        blurIntensity.value = withTiming(0, { duration: 300 });
      }, delay);
      return () => clearTimeout(timeout);
    }
  }, [index]);

  const animatedBlurProps = useAnimatedProps(() => ({
    intensity: blurIntensity.value,
  }));

  const itemContent = (
    <View style={styles.listItemContent}>
      {/* Avatar with country flag badge */}
      <View style={styles.avatarContainer}>
        <View style={[styles.avatar, { backgroundColor: visitor.avatarColor }]}>
          <Text style={styles.avatarText}>{visitor.initials}</Text>
        </View>
        <View style={[styles.flagBadge, { backgroundColor: cardBg }]}>
          <CountryFlag isoCode={visitor.countryCode} size={16} />
        </View>
      </View>

      {/* Visitor info */}
      <View style={styles.visitorInfo}>
        <View style={styles.nameRow}>
          <Text style={[styles.visitorName, { color: colors.text }]} numberOfLines={1}>
            {visitor.name}
          </Text>
          <Text style={[styles.timeText, { color: colors.secondaryText }]}>
            {formatTimeAgo(visitor.joinedAt)}
          </Text>
        </View>
        <View style={styles.detailsRow}>
          <View style={styles.pageContainer}>
            <Ionicons name="link-outline" size={12} color={colors.secondaryText} />
            <Text style={[styles.pageText, { color: colors.secondaryText }]} numberOfLines={1}>
              {visitor.currentPage}
            </Text>
          </View>
          <Ionicons
            name={DEVICE_ICONS[visitor.device] as any}
            size={16}
            color={colors.icon}
          />
        </View>
      </View>
    </View>
  );

  return (
    <Animated.View
      entering={FadeIn.delay(Math.min(index * 40, 150)).duration(250)}
      exiting={FadeOut.duration(200)}
      layout={LinearTransition.duration(250)}
    >
      <Pressable
        onPress={() => onPress(visitor)}
        style={({ pressed }) => [
          styles.listItem,
          { backgroundColor: cardBg },
          pressed && styles.listItemPressed,
        ]}
      >
        {isIOS ? (
          <View style={styles.listItemBlurContainer}>
            {itemContent}
            <AnimatedBlurView
              tint={blurTint}
              animatedProps={animatedBlurProps}
              style={StyleSheet.absoluteFill}
              pointerEvents="none"
            />
          </View>
        ) : (
          itemContent
        )}
      </Pressable>
    </Animated.View>
  );
});

// ============================================================================
// Component: DetailRow
// ============================================================================

const DetailRow = ({
  label,
  value,
  colorScheme,
  icon,
}: {
  label: string;
  value: string;
  colorScheme: 'light' | 'dark';
  icon: keyof typeof Ionicons.glyphMap;
}) => (
  <View style={[styles.detailRow, { borderBottomColor: Colors[colorScheme].border }]}>
    <View style={styles.detailRowLeft}>
      <Ionicons name={icon} size={20} color={Colors[colorScheme].icon} />
      <Text style={[styles.detailLabel, { color: Colors[colorScheme].secondaryText }]}>
        {label}
      </Text>
    </View>
    <Text style={[styles.detailValue, { color: Colors[colorScheme].text }]}>
      {value}
    </Text>
  </View>
);

// ============================================================================
// Component: VisitorDetailsSheet
// ============================================================================

const VisitorDetailsSheet = ({
  visitor,
  colorScheme,
  onClose,
}: {
  visitor: Visitor | null;
  colorScheme: 'light' | 'dark';
  onClose: () => void;
}) => {
  if (!visitor) return null;

  const sheetBg = colorScheme === 'dark' ? '#1C1C1E' : '#FFFFFF';

  return (
    <View style={styles.sheetContent}>
      {/* Header */}
      <View style={styles.sheetHeader}>
        <View style={styles.sheetAvatarContainer}>
          <View style={[styles.sheetAvatar, { backgroundColor: visitor.avatarColor }]}>
            <Text style={styles.sheetAvatarText}>{visitor.initials}</Text>
          </View>
          <View style={[styles.sheetFlagBadge, { backgroundColor: sheetBg }]}>
            <CountryFlag isoCode={visitor.countryCode} size={18} />
          </View>
        </View>
        <View style={styles.sheetHeaderInfo}>
          <Text style={[styles.sheetName, { color: Colors[colorScheme].text }]}>
            {visitor.name}
          </Text>
          <Text style={[styles.sheetCountry, { color: Colors[colorScheme].secondaryText }]}>
            {visitor.countryName}
          </Text>
        </View>
        <View style={styles.liveStatusBadge}>
          <View style={styles.liveStatusDot} />
          <Text style={styles.liveStatusText}>Online</Text>
        </View>
      </View>

      {/* Details */}
      <View style={styles.detailsContainer}>
        <DetailRow
          label="Current Page"
          value={visitor.currentPage}
          colorScheme={colorScheme}
          icon="globe-outline"
        />
        <DetailRow
          label="Session Duration"
          value={formatDuration(visitor.sessionDuration)}
          colorScheme={colorScheme}
          icon="time-outline"
        />
        <DetailRow
          label="Pages Viewed"
          value={visitor.pagesViewed.toString()}
          colorScheme={colorScheme}
          icon="documents-outline"
        />
        <DetailRow
          label="Joined"
          value={formatTimeAgo(visitor.joinedAt)}
          colorScheme={colorScheme}
          icon="enter-outline"
        />
      </View>

      {/* Action Button */}
      <Pressable
        style={[styles.actionButton, { backgroundColor: Colors[colorScheme].tint }]}
        onPress={onClose}
      >
        <Ionicons
          name="chatbubble-outline"
          size={20}
          color={colorScheme === 'dark' ? '#000' : '#fff'}
        />
        <Text style={[styles.actionButtonText, { color: colorScheme === 'dark' ? '#000' : '#fff' }]}>
          Start Conversation
        </Text>
      </Pressable>
    </View>
  );
};

// ============================================================================
// Main Screen Component
// ============================================================================

export default function ExploreScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const insets = useSafeAreaInsets();
  const bottomSheetRef = useRef<BottomSheet>(null);
  const [selectedVisitor, setSelectedVisitor] = useState<Visitor | null>(null);

  // Track if this is the first mount to avoid double animation
  const isFirstMount = useRef(true);
  const [refreshKey, setRefreshKey] = useState(0);

  // Re-trigger animations when tab comes into focus (skip first mount)
  useFocusEffect(
    useCallback(() => {
      if (isFirstMount.current) {
        isFirstMount.current = false;
        return;
      }
      setRefreshKey(k => k + 1);
    }, [])
  );

  const visitors = useLiveVisitors(5, refreshKey);
  const snapPoints = useMemo(() => ['70%'], []);

  const handleVisitorPress = useCallback((visitor: Visitor) => {
    setSelectedVisitor(visitor);
    bottomSheetRef.current?.snapToIndex(0);
  }, []);

  const handleSheetClose = useCallback(() => {
    setSelectedVisitor(null);
  }, []);

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        opacity={0.5}
      />
    ),
    []
  );

  const renderItem = useCallback(
    ({ item, index }: { item: Visitor; index: number }) => (
      <VisitorListItem
        visitor={item}
        index={index}
        onPress={handleVisitorPress}
        colorScheme={colorScheme}
      />
    ),
    [handleVisitorPress, colorScheme]
  );

  const sheetBgColor = colorScheme === 'dark' ? '#1C1C1E' : '#FFFFFF';

  return (
    <View style={[styles.container, { backgroundColor: Colors[colorScheme].background }]}>
      <LiveCounterHeader count={visitors.length} colorScheme={colorScheme} />

      <View style={styles.listWrapper}>
        <EdgeFade top height={20} />
        <Animated.FlatList
          data={visitors}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          itemLayoutAnimation={LinearTransition.duration(250)}
          contentContainerStyle={[
            styles.listContent,
            { paddingBottom: insets.bottom + 100 },
          ]}
          showsVerticalScrollIndicator={false}
        />
        <EdgeFade bottom height={80} />
      </View>

      <BottomSheet
        ref={bottomSheetRef}
        index={-1}
        snapPoints={snapPoints}
        enablePanDownToClose
        onClose={handleSheetClose}
        backdropComponent={renderBackdrop}
        backgroundStyle={[
          styles.sheetBackground,
          { backgroundColor: sheetBgColor },
        ]}
        handleIndicatorStyle={[
          styles.handleIndicator,
          { backgroundColor: Colors[colorScheme].border },
        ]}
      >
        <BottomSheetView style={styles.sheetViewContainer}>
          <VisitorDetailsSheet
            visitor={selectedVisitor}
            colorScheme={colorScheme}
            onClose={() => bottomSheetRef.current?.close()}
          />
        </BottomSheetView>
      </BottomSheet>
    </View>
  );
}

// ============================================================================
// Styles
// ============================================================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 28,
    paddingTop: 16,
    paddingBottom: 8,
    zIndex: 10,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  liveText: {
    fontSize: 16,
    fontWeight: '600',
  },

  // Live Indicator
  liveIndicatorContainer: {
    width: 16,
    height: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#22C55E',
    position: 'absolute',
  },
  livePulseRing: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#22C55E',
    position: 'absolute',
  },

  // Counter
  counterContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  counterNumber: {
    fontSize: 20,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  counterLabel: {
    fontSize: 13,
    fontWeight: '500',
  },

  // List
  listWrapper: {
    flex: 1,
    position: 'relative',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },

  // List Item
  listItem: {
    marginBottom: 6,
    borderRadius: 12,
    overflow: 'hidden',
  },
  listItemBlurContainer: {
    overflow: 'hidden',
    borderRadius: 12,
  },
  listItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    gap: 10,
  },
  listItemPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }],
  },

  // Avatar with flag badge
  avatarContainer: {
    position: 'relative',
    width: 40,
    height: 40,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
  flagBadge: {
    position: 'absolute',
    bottom: -3,
    right: -3,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
    overflow: 'hidden',
  },

  // Visitor info
  visitorInfo: {
    flex: 1,
    gap: 4,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  visitorName: {
    fontSize: 15,
    fontWeight: '600',
    flex: 1,
  },
  timeText: {
    fontSize: 12,
    marginLeft: 8,
  },
  detailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flex: 1,
  },
  pageText: {
    fontSize: 13,
    flex: 1,
  },

  // Bottom Sheet
  sheetBackground: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  handleIndicator: {
    width: 40,
    height: 4,
    borderRadius: 2,
  },
  sheetViewContainer: {
    flex: 1,
  },
  sheetContent: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 100,
  },

  // Sheet Header
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  sheetAvatarContainer: {
    position: 'relative',
    width: 44,
    height: 44,
  },
  sheetAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheetAvatarText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  sheetFlagBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
    overflow: 'hidden',
  },
  sheetHeaderInfo: {
    flex: 1,
    marginLeft: 12,
  },
  sheetName: {
    fontSize: 18,
    fontWeight: '700',
  },
  sheetCountry: {
    fontSize: 14,
    marginTop: 1,
  },
  liveStatusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(34, 197, 94, 0.15)',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    gap: 6,
  },
  liveStatusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#22C55E',
  },
  liveStatusText: {
    color: '#22C55E',
    fontSize: 13,
    fontWeight: '600',
  },

  // Details
  detailsContainer: {
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  detailRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailLabel: {
    fontSize: 14,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '500',
  },

  // Action Button
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 14,
    gap: 8,
    marginTop: 'auto',
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
