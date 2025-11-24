import { StyleSheet, ScrollView, Pressable, View } from 'react-native';
import { Link, router } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';

interface TabVariant {
  title: string;
  description: string;
  icon: any;
  href: string;
}

const tabVariants: TabVariant[] = [
  {
    title: 'Custom Animated Tabs',
    description: 'Reanimated 4 with full customization',
    icon: 'wand.and.stars',
    href: '/bottom-tabs/custom-tabs',
  },
  // {
  //   title: 'Native Platform Tabs',
  //   description: 'React Navigation native tabs',
  //   icon: 'app.badge',
  //   href: '/bottom-tabs/native',
  // },
];

export default function BottomTabsCategory() {
  const colorScheme = useColorScheme();

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={[
        styles.header,
        {
          backgroundColor: Colors[colorScheme ?? 'light'].background,
          borderBottomColor: Colors[colorScheme ?? 'light'].border,
        }
      ]}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <IconSymbol
            name="chevron.left"
            size={24}
            color={Colors[colorScheme ?? 'light'].icon}
          />
        </Pressable>
        <ThemedText style={styles.title}>Bottom Tabs</ThemedText>
      </ThemedView>

      <ScrollView style={styles.scrollView}>
        <ThemedView>
          {tabVariants.map((variant, index) => (
            <Link key={variant.title} href={variant.href} asChild>
              <Pressable
                style={({ pressed }) => [
                  styles.listItem,
                  {
                    borderBottomColor: Colors[colorScheme ?? 'light'].border,
                    backgroundColor: pressed
                      ? (colorScheme === 'dark' ? '#0a0a0a' : '#fafafa')
                      : 'transparent',
                  },
                  index === tabVariants.length - 1 && { borderBottomWidth: 0 },
                ]}
              >
                <View style={styles.listItemContent}>
                  <ThemedText
                    style={styles.listItemTitle}
                    numberOfLines={0}
                  >
                    {variant.title}
                  </ThemedText>
                  <ThemedText
                    style={[
                      styles.listItemDescription,
                      { color: Colors[colorScheme ?? 'light'].secondaryText }
                    ]}
                    numberOfLines={0}
                  >
                    {variant.description}
                  </ThemedText>
                </View>
                <IconSymbol
                  name="chevron.right"
                  size={24}
                  color={Colors[colorScheme ?? 'light'].icon}
                />
              </Pressable>
            </Link>
          ))}
        </ThemedView>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    gap: 4,
  },
  backButton: {
    padding: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    letterSpacing: -0.4,
  },
  scrollView: {
    flex: 1,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    gap: 16,
  },
  listItemContent: {
    flex: 1,
    gap: 6,
    marginRight: 12,
  },
  listItemTitle: {
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: -0.2,
  },
  listItemDescription: {
    fontSize: 13,
  },
});
