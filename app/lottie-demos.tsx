import { StyleSheet, ScrollView, Pressable } from 'react-native';
import { router } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function LottieDemos() {
  return (
    <ScrollView style={styles.container}>
      <ThemedView style={styles.content}>
        <ThemedView style={styles.header}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <IconSymbol name="chevron.left" size={24} color="#007AFF" />
          </Pressable>
          <ThemedText type="title">Lottie Demos</ThemedText>
        </ThemedView>

        <ThemedView style={styles.placeholder}>
          <IconSymbol name="film" size={64} color="#5856D6" />
          <ThemedText type="subtitle" style={styles.placeholderTitle}>
            Coming Soon
          </ThemedText>
          <ThemedText style={styles.placeholderText}>
            Lottie animation demos will be added here
          </ThemedText>
        </ThemedView>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 32,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    gap: 16,
  },
  placeholderTitle: {
    marginTop: 16,
  },
  placeholderText: {
    textAlign: 'center',
    opacity: 0.7,
  },
});
