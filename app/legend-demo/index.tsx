import { EdgeBlurGradients } from '@/components/edge-blur-gradients';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { FontAwesome5, Ionicons } from '@expo/vector-icons';
import { LegendList } from '@legendapp/list';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import CountryFlag from 'react-native-country-flag';
import Animated, {
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  withTiming
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Create an Animated version of LegendList to support Reanimated scroll events
const AnimatedLegendList = Animated.createAnimatedComponent(LegendList);

type ChatSource = 'whatsapp' | 'line' | 'messenger' | 'instagram' | 'sms';
type FilterType = 'All' | 'Unresolved' | 'Unread' | 'Groups' | 'Mentions' | 'Archived' | 'Spam';

const SOURCES: { [key in ChatSource]: { icon: string; color: string } } = {
  whatsapp: { icon: 'whatsapp', color: '#25D366' },
  line: { icon: 'line', color: '#00C300' },
  messenger: { icon: 'facebook-messenger', color: '#0084FF' },
  instagram: { icon: 'instagram', color: '#E1306C' },
  sms: { icon: 'sms', color: '#34B7F1' },
};

// ISO 3166-1 alpha-2 codes
const COUNTRIES = ['us', 'gb', 'jp', 'in', 'fr', 'de', 'br', 'ca', 'au', 'kr', 'es', 'it', 'mx', 'ru', 'cn'];

// Darker, more premium color shades
const AVATAR_COLORS = [
  '#C0392B', // Dark Red
  '#8E44AD', // Wisteria Purple
  '#2980B9', // Belize Hole Blue
  '#16A085', // Green Sea
  '#27AE60', // Nephritis Green
  '#D35400', // Pumpkin Orange
  '#7F8C8D', // Asbestos Grey
  '#2C3E50', // Midnight Blue
  '#8E44AD', // Studio Purple
  '#A04000', // Dark Orange
];

const REAL_NAMES = [
  'Alice Johnson', 'Bob Smith', 'Charlie Brown', 'David Lee', 'Emma Wilson',
  'Frank Miller', 'Grace Davis', 'Henry Garcia', 'Isabella Martinez', 'Jack Robinson',
  'Liam Thompson', 'Mia Anderson', 'Noah Thomas', 'Olivia Taylor', 'Sophia Moore',
  'James Jackson', 'Lucas White', 'Charlotte Harris', 'Benjamin Martin', 'Amelia Clark',
  'Elijah Lewis', 'Harper Walker', 'William Hall', 'Evelyn Allen', 'Alexander Young',
  'Ava King', 'Michael Wright', 'Abigail Scott', 'Daniel Green', 'Emily Baker'
];

// Mock data for chat list
const generateMockChats = (count = 50) => {
  return Array.from({ length: count }).map((_, i) => {
    const sourceKeys = Object.keys(SOURCES) as ChatSource[];
    const source = sourceKeys[i % sourceKeys.length];
    const name = REAL_NAMES[i % REAL_NAMES.length] + (i >= REAL_NAMES.length ? ` ${i}` : '');
    const isEscalated = i % 7 === 0; // Every 7th chat is escalated
    
    return {
      id: i.toString(),
      name: name,
      initials: name.split(' ').map(n => n[0]).join('').substring(0, 2),
      avatarColor: AVATAR_COLORS[i % AVATAR_COLORS.length],
      lastMessage: isEscalated ? 'I need to speak to a human agent immediately.' : (i % 3 === 0 ? 'Hey, how are you doing?' : i % 3 === 1 ? 'Can we meet tomorrow?' : 'Sent a photo'),
      time: '10:30 AM',
      unreadCount: i % 5 === 0 ? (i % 3) + 1 : 0,
      isOnline: i % 4 === 0,
      country: COUNTRIES[i % COUNTRIES.length],
      source: source,
      isEscalated: isEscalated,
    };
  });
};

const ITEM_HEIGHT = 80;

const ListItem = React.memo(({ item, onPress, theme }: { item: any, onPress: () => void, theme: 'light' | 'dark' }) => {
  const sourceInfo = SOURCES[item.source as ChatSource];
  const colors = Colors[theme];
  
  // Theme-specific styles
  const itemBackgroundColor = item.isEscalated 
    ? (theme === 'dark' ? '#3A3000' : '#FEF9E7') 
    : colors.background;
    
  const textColor = colors.text;
  const secondaryTextColor = theme === 'dark' ? '#9BA1A6' : '#666';
  const escalatedMessageColor = theme === 'dark' ? '#F39C12' : '#D35400';
  const borderColor = colors.border;

  return (
    <TouchableOpacity
      style={[
        styles.itemContainer,
        { 
          backgroundColor: itemBackgroundColor,
          borderBottomColor: borderColor,
        }
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {item.isEscalated && <View style={styles.escalatedIndicator} />}
      
      <View style={styles.avatarContainer}>
        <View style={[styles.avatar, { backgroundColor: item.avatarColor }]}>
          <Text style={styles.avatarText}>{item.initials}</Text>
        </View>
        <View style={[styles.flagContainer, { backgroundColor: itemBackgroundColor }]}>
          <CountryFlag isoCode={item.country} size={16} style={styles.flag} />
        </View>
        {item.isOnline && <View style={[styles.onlineBadge, { borderColor: itemBackgroundColor }]} />}
      </View>
      
      <View style={styles.contentContainer}>
        <View style={styles.headerRow}>
          <View style={styles.nameContainer}>
            <Text style={[styles.name, { color: textColor }]} numberOfLines={1}>{item.name}</Text>
            {item.isEscalated && (
              <View style={styles.escalatedBadge}>
                <Text style={styles.escalatedText}>ESCALATED</Text>
              </View>
            )}
          </View>
          <Text style={[styles.time, { color: secondaryTextColor }]}>{item.time}</Text>
        </View>
        
        <View style={styles.messageRow}>
          <View style={styles.messageContent}>
            {item.lastMessage.includes('photo') && (
              <Ionicons name="camera" size={14} color={secondaryTextColor} style={styles.icon} />
            )}
            <Text 
              style={[
                styles.lastMessage, 
                { color: secondaryTextColor },
                item.isEscalated && { color: escalatedMessageColor, fontWeight: '500' }
              ]} 
              numberOfLines={1}
            >
              {item.lastMessage}
            </Text>
          </View>
          
          <View style={styles.metaContainer}>
            <FontAwesome5 
              name={sourceInfo.icon} 
              size={20} 
              color={sourceInfo.color} 
              style={styles.sourceIcon} 
            />
            {item.unreadCount > 0 && (
              <View style={styles.unreadBadge}>
                <Text style={styles.unreadText}>{item.unreadCount}</Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
});

const FilterChips = ({ 
  selected, 
  onSelect, 
  theme,
  style
}: { 
  selected: FilterType, 
  onSelect: (filter: FilterType) => void,
  theme: 'light' | 'dark',
  style?: any
}) => {
  const filters: FilterType[] = ['All', 'Unresolved', 'Unread', 'Groups', 'Mentions', 'Archived', 'Spam'];
  const insets = useSafeAreaInsets();
  const colors = Colors[theme];

  return (
    <Animated.View style={[
      styles.headerContainer, 
      { 
        paddingTop: insets.top + 10,
        backgroundColor: colors.background,
        borderBottomColor: colors.border
      },
      style
    ]}>
      <Text style={[styles.headerTitle, { color: colors.text }]}>Inbox</Text>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false} 
        contentContainerStyle={styles.filterContainer}
      >
        {filters.map((filter) => {
          const isActive = selected === filter;
          const activeBg = theme === 'dark' ? '#fff' : '#000';
          const inactiveBg = theme === 'dark' ? '#333' : '#f0f0f0';
          const activeText = theme === 'dark' ? '#000' : '#fff';
          const inactiveText = theme === 'dark' ? '#fff' : '#000';

          return (
            <TouchableOpacity
              key={filter}
              style={[
                styles.chip,
                { backgroundColor: isActive ? activeBg : inactiveBg }
              ]}
              onPress={() => onSelect(filter)}
            >
              <Text style={[
                styles.chipText,
                { color: isActive ? activeText : inactiveText }
              ]}>
                {filter}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </Animated.View>
  );
};

export default function LegendChatListScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const theme = colorScheme ?? 'light';
  const [selectedFilter, setSelectedFilter] = useState<FilterType>('All');
  const insets = useSafeAreaInsets();
  
  const allChats = useMemo(() => generateMockChats(), []);
  
  const filteredChats = useMemo(() => {
    switch (selectedFilter) {
      case 'Unresolved':
        return allChats.filter(chat => chat.isEscalated);
      case 'Unread':
        return allChats.filter(chat => chat.unreadCount > 0);
      default:
        return allChats;
    }
  }, [allChats, selectedFilter]);

  // Animation Logic
  const HEADER_HEIGHT = 120 + insets.top; // Approximate height including safe area
  const scrollY = useSharedValue(0);
  const headerTranslateY = useSharedValue(0);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      const deltaY = event.contentOffset.y - scrollY.value;
      scrollY.value = event.contentOffset.y;

      // Only collapse if we've scrolled past the top bounce area
      if (scrollY.value > 0) {
        // Clamp the translation between -HEADER_HEIGHT (hidden) and 0 (visible)
        headerTranslateY.value = Math.max(
          Math.min(headerTranslateY.value - deltaY, 0),
          -100 // Hide mostly, but keep a bit if needed, or fully hide
        );
      } else {
        headerTranslateY.value = 0;
      }
    },
  });

  const headerStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: withTiming(headerTranslateY.value, { duration: 16 }) }],
    };
  });

  const renderItem = ({ item }: { item: any }) => (
    <ListItem 
      item={item} 
      onPress={() => router.push({ pathname: '/legend-chat', params: { name: item.name } })}
      theme={theme}
    />
  );

  return (
    <ThemedView style={styles.container}>
      <FilterChips 
        selected={selectedFilter} 
        onSelect={setSelectedFilter} 
        theme={theme} 
        style={[styles.absoluteHeader, headerStyle]}
      />
      
      <AnimatedLegendList
        data={filteredChats}
        renderItem={renderItem}
        keyExtractor={(item: any) => item.id}
        estimatedItemSize={ITEM_HEIGHT}
        contentContainerStyle={[
          styles.listContent, 
          { paddingTop: HEADER_HEIGHT } // Push content down to make room for absolute header
        ]}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
      />
      <EdgeBlurGradients disableTop bottomHeight={60} />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 100,
  },
  headerContainer: {
    paddingBottom: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    zIndex: 10,
  },
  absoluteHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  headerTitle: {
    fontSize: 34,
    fontWeight: '700',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  filterContainer: {
    paddingHorizontal: 16,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
  },
  itemContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
    height: ITEM_HEIGHT,
  },
  escalatedIndicator: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    backgroundColor: '#F1C40F',
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 16,
    marginLeft: 4,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  flagContainer: {
    position: 'absolute',
    top: -4,
    left: -4,
    borderRadius: 12,
    padding: 2,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    overflow: 'hidden',
  },
  flag: {
    borderRadius: 8,
    width: 16,
    height: 16,
  },
  onlineBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#4CD964',
    borderWidth: 2,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  nameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    marginRight: 8,
    flexShrink: 1,
  },
  escalatedBadge: {
    backgroundColor: '#F1C40F',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  escalatedText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#fff',
  },
  time: {
    fontSize: 12,
    fontWeight: '500',
  },
  messageRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  messageContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  icon: {
    marginRight: 4,
  },
  lastMessage: {
    fontSize: 14,
    flex: 1,
  },
  metaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  sourceIcon: {
    opacity: 0.9,
  },
  unreadBadge: {
    backgroundColor: '#007AFF',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  unreadText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: '700',
  },
});
