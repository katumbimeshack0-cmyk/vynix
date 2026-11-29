import React, { useState } from 'react';
import { useRouter } from 'expo-router';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
} from 'react-native';

const interests = [
  'Music',
  'Comedy',
  'Sports',
  'Gaming',
  'Dance',
  'Movies',
  'Fashion',
  'Food',
  'Travel',
  'Technology',
  'Education',
  'Business',
  'Lifestyle',
  'Fitness',
  'Art',
  'News',
];

export default function InterestsScreen() {
  const [selected, setSelected] = useState<string[]>([]);
  const router = useRouter();

  const toggleInterest = (interest: string) => {
    setSelected((previous) => {
      if (previous.includes(interest)) {
        return previous.filter((item) => item !== interest);
      }

      if (previous.length >= 3) {
        return previous;
      }

      return [...previous, interest];
    });
  };

  const canContinue = selected.length === 3;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <StatusBar barStyle="dark-content" />

      <Text style={styles.logo}>VYNIX</Text>

      <View style={styles.header}>
        <Text style={styles.heading}>
          Discover your interests.
        </Text>

        <Text style={styles.description}>
          Choose three topics you enjoy. We will use your
          selections to personalise your experience.
        </Text>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>
          Choose your interests
        </Text>

        <Text style={styles.selectionCount}>
          {selected.length}/3
        </Text>
      </View>

      <View style={styles.grid}>
        {interests.map((interest) => {
          const active = selected.includes(interest);

          return (
            <TouchableOpacity
              key={interest}
              activeOpacity={0.75}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              onPress={() => toggleInterest(interest)}
              style={[
                styles.card,
                active && styles.activeCard,
              ]}
            >
              <Text
                style={[
                  styles.cardText,
                  active && styles.activeText,
                ]}
              >
                {interest}
              </Text>

              {active && (
                <Text style={styles.selectedLabel}>
                  Selected
                </Text>
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.footer}>
        <Text style={styles.counter}>
          {canContinue
            ? 'Your interests are ready.'
            : `Select ${3 - selected.length} more ${
                3 - selected.length === 1
                  ? 'interest'
                  : 'interests'
              }`}
        </Text>

        <TouchableOpacity
          activeOpacity={0.85}
          disabled={!canContinue}
onPress={() => {
  router.dismissAll();
  router.replace('./home');
}}
          style={[
            styles.button,
            !canContinue && styles.disabledButton,
          ]}
        >
          <Text style={styles.buttonText}>
            Continue
          </Text>
        </TouchableOpacity>

        <Text style={styles.footerNote}>
          You can update your interests later.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  container: {
    flexGrow: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 26,
    paddingTop: 65,
    paddingBottom: 35,
  },

  logo: {
    color: '#111111',
    fontSize: 25,
    fontWeight: '800',
    letterSpacing: 5,
    textAlign: 'center',
    marginBottom: 55,
  },

  header: {
    marginBottom: 35,
  },

  heading: {
    color: '#111111',
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -0.8,
    lineHeight: 37,
    marginBottom: 12,
  },

  description: {
    color: '#777777',
    fontSize: 15,
    lineHeight: 23,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },

  sectionTitle: {
    color: '#222222',
    fontSize: 15,
    fontWeight: '700',
  },

  selectionCount: {
    color: '#EC4899',
    fontSize: 14,
    fontWeight: '700',
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },

  card: {
    width: '48%',
    minHeight: 62,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8E8E8',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    justifyContent: 'center',
  },

  activeCard: {
    backgroundColor: '#FFF5FA',
    borderColor: '#EC4899',
    borderWidth: 1.5,
  },

  cardText: {
    color: '#333333',
    fontSize: 15,
    fontWeight: '600',
  },

  activeText: {
    color: '#EC4899',
  },

  selectedLabel: {
    color: '#EC4899',
    fontSize: 10,
    fontWeight: '600',
    marginTop: 4,
  },

  footer: {
    marginTop: 32,
  },

  counter: {
    color: '#777777',
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 16,
  },

  button: {
    height: 55,
    backgroundColor: '#EC4899',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },

  disabledButton: {
    backgroundColor: '#F3DCE7',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.5,
  },

  footerNote: {
    color: '#999999',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 18,
  },
});
