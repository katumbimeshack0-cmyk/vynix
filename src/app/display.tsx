import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
  Switch,
  ActivityIndicator,
  useColorScheme,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

type ThemeMode = 'system' | 'light' | 'dark';
type TextScale = 'small' | 'default' | 'large';

const STORAGE_KEYS = {
  theme: 'vynix_display_theme',
  textSize: 'vynix_display_text_size',
  reduceMotion: 'vynix_reduce_motion',
};

const THEME_OPTIONS: { label: string; value: ThemeMode }[] = [
  { label: 'Light', value: 'light' },
  { label: 'Dark', value: 'dark' },
  { label: 'System', value: 'system' },
];

const TEXT_OPTIONS: { label: string; value: TextScale }[] = [
  { label: 'Small', value: 'small' },
  { label: 'Default', value: 'default' },
  { label: 'Large', value: 'large' },
];

export default function DisplayScreen() {
  const router = useRouter();
  const deviceTheme = useColorScheme();

  const [theme, setTheme] = useState<ThemeMode>('system');
  const [textScale, setTextScale] = useState<TextScale>('default');
  const [reduceMotion, setReduceMotion] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPreferences = async () => {
      try {
        const [savedTheme, savedTextSize, savedMotion] =
          await AsyncStorage.multiGet([
            STORAGE_KEYS.theme,
            STORAGE_KEYS.textSize,
            STORAGE_KEYS.reduceMotion,
          ]);

        if (
          savedTheme[1] === 'system' ||
          savedTheme[1] === 'light' ||
          savedTheme[1] === 'dark'
        ) {
          setTheme(savedTheme[1]);
        }

        if (
          savedTextSize[1] === 'small' ||
          savedTextSize[1] === 'default' ||
          savedTextSize[1] === 'large'
        ) {
          setTextScale(savedTextSize[1]);
        }

        if (savedMotion[1] !== null) {
          setReduceMotion(savedMotion[1] === 'true');
        }
      } catch {
        console.warn('Unable to load display preferences.');
      } finally {
        setLoading(false);
      }
    };

    loadPreferences();
  }, []);

  const updateTheme = async (value: ThemeMode) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.theme, value);
      setTheme(value);
    } catch {
      console.warn('Unable to save theme preference.');
    }
  };

  const updateTextSize = async (value: TextScale) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.textSize, value);
      setTextScale(value);
    } catch {
      console.warn('Unable to save text size preference.');
    }
  };

  const updateReduceMotion = async (value: boolean) => {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEYS.reduceMotion,
        String(value),
      );
      setReduceMotion(value);
    } catch {
      console.warn('Unable to save accessibility preference.');
    }
  };

  const effectiveTheme =
    theme === 'system' ? deviceTheme || 'light' : theme;

  const isDark = effectiveTheme === 'dark';

  const colors = {
    background: isDark ? '#101014' : '#FFFFFF',
    surface: isDark ? '#1C1C22' : '#FFFFFF',
    text: isDark ? '#FFFFFF' : '#111111',
    secondary: isDark ? '#A0A0AA' : '#858585',
    border: isDark ? '#303039' : '#EEEEEE',
    accent: '#EC4899',
    selected: isDark ? '#351C2A' : '#FFF2F8',
  };

  const previewSize =
    textScale === 'small' ? 12 : textScale === 'large' ? 18 : 15;

  if (loading) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: '#FFFFFF' }]}>
        <StatusBar barStyle="dark-content" />
        <ActivityIndicator size="large" color="#EC4899" />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      <View style={[styles.header, { borderBottomColor: colors.border }]}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={23} color={colors.text} />
        </TouchableOpacity>

        <Text style={[styles.headerTitle, { color: colors.text }]}>
          Display
        </Text>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.intro}>
          <Text style={[styles.title, { color: colors.text }]}>
            Display preferences
          </Text>

          <Text style={[styles.subtitle, { color: colors.secondary }]}>
            Personalize the appearance and reading experience of VYNIX.
          </Text>
        </View>

        {/* APPEARANCE */}

        <View style={styles.section}>
          <Text style={[styles.sectionHeading, { color: colors.secondary }]}>
            APPEARANCE
          </Text>

          <Text style={[styles.sectionDescription, { color: colors.secondary }]}>
            Choose how VYNIX appears on your device.
          </Text>

          <View
            style={[
              styles.optionsCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            {THEME_OPTIONS.map((option, index) => {
              const selected = theme === option.value;

              return (
                <TouchableOpacity
                  key={option.value}
                  style={[
                    styles.optionRow,
                    index !== THEME_OPTIONS.length - 1 && {
                      borderBottomWidth: StyleSheet.hairlineWidth,
                      borderBottomColor: colors.border,
                    },
                  ]}
                  onPress={() => updateTheme(option.value)}
                  activeOpacity={0.7}
                >
                  <View style={styles.optionLeft}>
                    <View
                      style={[
                        styles.radioOuter,
                        {
                          borderColor: selected
                            ? colors.accent
                            : colors.secondary,
                        },
                      ]}
                    >
                      {selected && <View style={styles.radioInner} />}
                    </View>

                    <Text style={[styles.optionLabel, { color: colors.text }]}>
                      {option.label}
                    </Text>
                  </View>

                  {option.value === 'system' && (
                    <Text style={[styles.optionHint, { color: colors.secondary }]}>
                      Device default
                    </Text>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* TEXT SIZE */}

        <View style={styles.section}>
          <Text style={[styles.sectionHeading, { color: colors.secondary }]}>
            TEXT SIZE
          </Text>

          <Text style={[styles.sectionDescription, { color: colors.secondary }]}>
            Choose a comfortable reading size.
          </Text>

          <View
            style={[
              styles.optionsCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            {TEXT_OPTIONS.map((option, index) => {
              const selected = textScale === option.value;

              return (
                <TouchableOpacity
                  key={option.value}
                  style={[
                    styles.optionRow,
                    index !== TEXT_OPTIONS.length - 1 && {
                      borderBottomWidth: StyleSheet.hairlineWidth,
                      borderBottomColor: colors.border,
                    },
                  ]}
                  onPress={() => updateTextSize(option.value)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.optionLabel,
                      { color: colors.text },
                      option.value === 'small' && { fontSize: 13 },
                      option.value === 'large' && { fontSize: 17 },
                    ]}
                  >
                    {option.label}
                  </Text>

                  {selected && (
                    <Ionicons
                      name="checkmark-circle"
                      size={21}
                      color={colors.accent}
                    />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>

          <View
            style={[
              styles.previewCard,
              { backgroundColor: colors.selected },
            ]}
          >
            <Text style={[styles.previewHeading, { color: colors.text }]}>
              Text preview
            </Text>

            <Text
              style={{
                color: colors.text,
                fontSize: previewSize,
                lineHeight: previewSize * 1.55,
                marginTop: 7,
              }}
            >
              Welcome to VYNIX. Discover creators, explore content and connect
              with your community.
            </Text>

            <Text style={[styles.previewCaption, { color: colors.secondary }]}>
              Preview of your selected text size.
            </Text>
          </View>
        </View>

        {/* ACCESSIBILITY */}

        <View style={styles.section}>
          <Text style={[styles.sectionHeading, { color: colors.secondary }]}>
            ACCESSIBILITY
          </Text>

          <View style={styles.accessibilityRow}>
            <View style={styles.accessibilityInfo}>
              <Text style={[styles.accessibilityTitle, { color: colors.text }]}>
                Reduce motion
              </Text>

              <Text style={[styles.sectionDescription, { color: colors.secondary }]}>
                Reduce animation and motion effects where supported.
              </Text>
            </View>

            <Switch
              value={reduceMotion}
              onValueChange={updateReduceMotion}
              trackColor={{
                false: '#D5D5D5',
                true: '#F5B4D2',
              }}
              thumbColor={reduceMotion ? '#EC4899' : '#FFFFFF'}
            />
          </View>
        </View>

        {/* INFORMATION */}

        <View
          style={[
            styles.informationCard,
            { backgroundColor: colors.selected },
          ]}
        >
          <Ionicons
            name="information-circle-outline"
            size={20}
            color={colors.accent}
          />

          <Text style={[styles.informationText, { color: colors.text }]}>
            Your preferences are saved on this device. Applying theme,
            text-size and motion settings across every VYNIX screen requires
            the shared app-wide display system.
          </Text>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerBrand}>VYNIX</Text>
          <Text style={[styles.footerTagline, { color: colors.secondary }]}>
            Redefining the Digital World.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    height: 58,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  backButton: {
    width: 42,
    height: 42,
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
  },
  headerSpacer: {
    width: 42,
  },
  scrollContent: {
    paddingBottom: 30,
  },
  intro: {
    paddingHorizontal: 20,
    paddingTop: 27,
    paddingBottom: 25,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 21,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#EEEEEE',
  },
  sectionHeading: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.1,
    marginBottom: 7,
  },
  sectionDescription: {
    fontSize: 13,
    lineHeight: 19,
  },
  optionsCard: {
    borderWidth: 1,
    borderRadius: 12,
    marginTop: 15,
    overflow: 'hidden',
  },
  optionRow: {
    minHeight: 54,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  optionLabel: {
    fontSize: 15,
    fontWeight: '500',
  },
  optionHint: {
    fontSize: 12,
  },
  radioOuter: {
    width: 19,
    height: 19,
    borderRadius: 10,
    borderWidth: 1.7,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioInner: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#EC4899',
  },
  previewCard: {
    marginTop: 14,
    padding: 16,
    borderRadius: 12,
  },
  previewHeading: {
    fontSize: 14,
    fontWeight: '700',
  },
  previewCaption: {
    fontSize: 11,
    marginTop: 10,
  },
  accessibilityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 17,
    gap: 12,
  },
  accessibilityInfo: {
    flex: 1,
  },
  accessibilityTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 5,
  },
  informationCard: {
    marginHorizontal: 20,
    marginTop: 12,
    padding: 15,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 11,
  },
  informationText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 19,
  },
  footer: {
    alignItems: 'center',
    paddingTop: 32,
    paddingBottom: 15,
  },
  footerBrand: {
    color: '#7C3AED',
    fontSize: 17,
    fontWeight: '900',
    letterSpacing: 2,
  },
  footerTagline: {
    fontSize: 11,
    marginTop: 5,
  },
});