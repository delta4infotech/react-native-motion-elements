import { FadeIn } from '@/components/fade-in';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import { Stack } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

// Demo Card Component
const DemoCard = ({ colorScheme }: { colorScheme: 'light' | 'dark' }) => {
  const colors = Colors[colorScheme];
  return (
    <View style={[styles.card, { backgroundColor: colorScheme === 'dark' ? '#1C1C1E' : '#F5F5F5' }]}>
      <View style={styles.cardIcon}>
        <Ionicons name="person-circle" size={44} color={colors.tint} />
      </View>
      <View style={styles.cardContent}>
        <Text style={[styles.cardTitle, { color: colors.text }]}>John Doe</Text>
        <Text style={[styles.cardSubtitle, { color: colors.secondaryText }]}>San Francisco, USA</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={colors.icon} />
    </View>
  );
};

export default function BlurDemoScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const colors = Colors[colorScheme];

  // Key to force re-render and restart animation
  const [animKey, setAnimKey] = useState(0);

  const triggerReplay = () => setAnimKey(k => k + 1);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.contentContainer}
    >
      <Stack.Screen options={{ title: 'FadeIn Animation' }} />

      {/* FadeIn Animation Demo */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>FadeIn Component</Text>
        <Text style={[styles.sectionDesc, { color: colors.secondaryText }]}>
          Fade + Scale + Slide animation (cross-platform)
        </Text>

        <View style={styles.demoBox}>
          <FadeIn
            key={animKey}
            fromOpacity={0}
            fromY={20}
            fromScale={0.95}
            duration={400}
            damping={15}
          >
            <DemoCard colorScheme={colorScheme} />
          </FadeIn>
        </View>

        <Pressable
          style={[styles.button, { backgroundColor: '#22C55E' }]}
          onPress={triggerReplay}
        >
          <Ionicons name="refresh" size={18} color="#fff" />
          <Text style={styles.buttonText}>Replay Animation</Text>
        </Pressable>

        <View style={styles.codeBox}>
          <Text style={[styles.codeText, { color: colors.secondaryText }]}>
            {`<FadeIn\n  fromOpacity={0}\n  fromY={20}\n  fromScale={0.95}\n  duration={400}\n  damping={15}\n>\n  <Content />\n</FadeIn>`}
          </Text>
        </View>
      </View>

      {/* Props Reference */}
      <View style={[styles.section, styles.propsSection]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Props Reference</Text>

        <Text style={[styles.propsTitle, { color: colors.text }]}>FadeIn</Text>
        <Text style={[styles.propsText, { color: colors.secondaryText }]}>
          • fromOpacity / toOpacity{'\n'}
          • fromY / toY - vertical offset{'\n'}
          • fromScale / toScale{'\n'}
          • duration - animation time (ms){'\n'}
          • delay - delay before start (ms){'\n'}
          • damping / stiffness - spring config{'\n'}
          • animationType - 'spring' | 'timing'
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  sectionDesc: {
    fontSize: 14,
    marginBottom: 16,
  },
  demoBox: {
    marginBottom: 12,
    borderRadius: 14,
    overflow: 'hidden',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 12,
    borderRadius: 14,
  },
  cardIcon: {
    width: 44,
    height: 44,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  cardSubtitle: {
    fontSize: 13,
    marginTop: 2,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    borderRadius: 10,
    gap: 8,
    marginBottom: 12,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#fff',
  },
  codeBox: {
    backgroundColor: 'rgba(128, 128, 128, 0.1)',
    padding: 12,
    borderRadius: 8,
  },
  codeText: {
    fontSize: 12,
    fontFamily: 'monospace',
    lineHeight: 18,
  },
  propsSection: {
    backgroundColor: 'rgba(128, 128, 128, 0.05)',
    padding: 16,
    borderRadius: 12,
    marginTop: 8,
  },
  propsTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 6,
  },
  propsText: {
    fontSize: 13,
    lineHeight: 20,
  },
});
