import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

interface DemoCategory {
  title: string;
  description: string;
  icon: string;
  href: string;
}

const demoCategories: DemoCategory[] = [
  {
    title: 'Bottom Tabs Navigation',
    description: 'Custom animated & native bottom tabs',
    icon: 'square.grid.2x2',
    href: '/bottom-tabs/custom-tabs',
  },
  {
    title: 'Moti Animations',
    description: 'Declarative animations with Moti',
    icon: 'sparkles',
    href: '/moti-demos',
  },
  {
    title: 'Skia Graphics',
    description: '2D graphics and custom drawings',
    icon: 'paintbrush',
    href: '/skia-demos',
  },
  {
    title: 'Lottie Animations',
    description: 'JSON-based vector animations',
    icon: 'film',
    href: '/lottie-demos',
  },
  {
    title: 'Reanimated Basics',
    description: 'Spring, timing & gesture animations',
    icon: 'wand.and.stars',
    href: '/reanimated-demos',
  },
  {
    title: 'UI Components',
    description: 'Animated buttons, cards & more',
    icon: 'square.stack.3d.up',
    href: '/ui-components',
  },
  {
    title: 'Legend Chat Demo',
    description: 'High-performance chat with @legendapp/list',
    icon: 'bubble.left.and.bubble.right',
    href: '/legend-demo',
  },
  {
    title: 'Blur Animation Demo',
    description: 'Animated blur fade-in effect with expo-blur',
    icon: 'eye',
    href: '/blur-demo',
  },
];

export default function HomeScreen() {
  const colorScheme = useColorScheme();

  return (
    <ScrollView style={styles.container}>
      <ThemedView style={styles.content}>
        <ThemedView style={styles.headerSection}>
          <ThemedText style={styles.heading}>Snippets</ThemedText>
        </ThemedView>

        {demoCategories.map((category, index) => (
          <Link key={category.title} href={category.href} asChild>
            <Pressable
              style={({ pressed }) => [
                styles.categorySection,
                {
                  borderBottomColor: Colors[colorScheme ?? 'light'].border,
                  backgroundColor: pressed
                    ? (colorScheme === 'dark' ? '#0a0a0a' : '#fafafa')
                    : 'transparent',
                },
                index === demoCategories.length - 1 && { borderBottomWidth: 0 },
              ]}
            >
              <View style={styles.categoryContent}>
                <ThemedText
                  style={styles.categoryTitle}
                  numberOfLines={0}
                >
                  {category.title}
                </ThemedText>
                <ThemedText
                  style={[
                    styles.categoryDescription,
                    { color: Colors[colorScheme ?? 'light'].secondaryText }
                  ]}
                  numberOfLines={0}
                >
                  {category.description}
                </ThemedText>
              </View>
              <IconSymbol
                name="arrow.right"
                size={28}
                color={Colors[colorScheme ?? 'light'].icon}
              />
            </Pressable>
          </Link>
        ))}
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingTop: 60,
  },
  headerSection: {
    paddingHorizontal: 30,
    paddingTop: 20,
    paddingBottom: 24,
  },
  heading: {
    fontSize: 48,
    fontWeight: '700',
    letterSpacing: -1.2,
  },
  categorySection: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingVertical: 24,
    paddingLeft: 30,
    paddingRight: 30,
    borderBottomWidth: 2,
    gap: 16,
  },
  categoryContent: {
    flex: 1,
    gap: 6,
    marginRight: 12,
    paddingHorizontal: 30,
  },
  categoryTitle: {
    fontSize: 20,
    fontWeight: '600',
    letterSpacing: -0.4,
  },
  categoryDescription: {
    fontSize: 14,
    letterSpacing: -0.1,
  },
});
