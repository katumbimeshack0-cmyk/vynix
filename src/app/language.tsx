import React, { useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  StatusBar,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import languageDatabase from './languages.json';

type Language = {
  code: string;
  name: string;
  nativeName: string;
  iso6391: string | null;
  scope: string;
};

const NATIVE_NAMES: Record<string, string> = {
  en: 'English',
  sw: 'Kiswahili',
  fr: 'Français',
  es: 'Español',
  pt: 'Português',
  de: 'Deutsch',
  it: 'Italiano',
  ar: 'العربية',
  hi: 'हिन्दी',
  zh: '中文',
  ja: '日本語',
  ko: '한국어',
  ru: 'Русский',
  tr: 'Türkçe',
  yo: 'Èdè Yorùbá',
  ha: 'Hausa',
  ig: 'Asụsụ Igbo',
  zu: 'isiZulu',
  am: 'አማርኛ',
};

const REGIONAL_VARIANTS: Language[] = [
  {
    code: 'en-US',
    name: 'English (United States)',
    nativeName: 'English',
    iso6391: 'en',
    scope: 'locale',
  },
  {
    code: 'en-GB',
    name: 'English (United Kingdom)',
    nativeName: 'English',
    iso6391: 'en',
    scope: 'locale',
  },
  {
    code: 'en-KE',
    name: 'English (Kenya)',
    nativeName: 'English',
    iso6391: 'en',
    scope: 'locale',
  },
  {
    code: 'pt-BR',
    name: 'Portuguese (Brazil)',
    nativeName: 'Português (Brasil)',
    iso6391: 'pt',
    scope: 'locale',
  },
  {
    code: 'pt-PT',
    name: 'Portuguese (Portugal)',
    nativeName: 'Português (Portugal)',
    iso6391: 'pt',
    scope: 'locale',
  },
  {
    code: 'es-MX',
    name: 'Spanish (Mexico)',
    nativeName: 'Español (México)',
    iso6391: 'es',
    scope: 'locale',
  },
  {
    code: 'zh-Hans',
    name: 'Chinese (Simplified)',
    nativeName: '简体中文',
    iso6391: 'zh',
    scope: 'locale',
  },
  {
    code: 'zh-Hant',
    name: 'Chinese (Traditional)',
    nativeName: '繁體中文',
    iso6391: 'zh',
    scope: 'locale',
  },
];
const LANGUAGES: Language[] = [
  ...languageDatabase.map(language => ({
    code: language.code,
    name: language.name,
    iso6391: language.iso6391,
    scope: language.scope,
    nativeName: NATIVE_NAMES[language.iso6391 || ''] || language.name,
  })),
  ...REGIONAL_VARIANTS,
].sort((a, b) => a.name.localeCompare(b.name));

export default function LanguageScreen() {
  const router = useRouter();
  const [search, setSearch] = useState('');
 const [selectedLanguage, setSelectedLanguage] = useState('eng');
 useEffect(() => {
  const loadLanguage = async () => {
    try {
      const savedLanguage = await AsyncStorage.getItem('vynix_language');

      if (savedLanguage) {
        setSelectedLanguage(savedLanguage);
      }
    } catch {
      console.log('Could not load saved language.');
    }
  };

  loadLanguage();
}, []);
 const saveLanguage = async () => {
  try {
    await AsyncStorage.setItem('vynix_language', selectedLanguage);
    Alert.alert('Language saved', 'Your language preference has been saved.');
    router.back();
  } catch {
    Alert.alert('Error', 'Could not save your language. Please try again.');
  }
};

  const filteredLanguages = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return LANGUAGES;

    return LANGUAGES.filter(
      language =>
        language.name.toLowerCase().includes(query) ||
        language.nativeName.toLowerCase().includes(query) ||
       language.code.toLowerCase().includes(query) ||
(language.iso6391 || '').toLowerCase().includes(query),
    );
  }, [search]);

  const renderLanguage = ({ item }: { item: Language }) => {
    const selected = selectedLanguage === item.code;

    return (
      <TouchableOpacity
        style={styles.languageRow}
        activeOpacity={0.7}
        onPress={() => setSelectedLanguage(item.code)}
      >
        <View style={styles.languageText}>
          <Text style={styles.languageName}>{item.name}</Text>
          <Text style={styles.nativeName}>{item.nativeName}</Text>
        </View>

        {selected && (
          <Ionicons name="checkmark-circle" size={23} color="#EC4899" />
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#111111" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Language</Text>

        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.intro}>
        <Text style={styles.title}>Choose your language</Text>
        <Text style={styles.subtitle}>
          Explore VYNIX in the language you feel most comfortable using.
        </Text>
      </View>

      <View style={styles.searchBox}>
        <Ionicons name="search-outline" size={21} color="#888888" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search languages"
          placeholderTextColor="#999999"
          value={search}
          onChangeText={setSearch}
          autoCorrect={false}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Ionicons name="close-circle" size={20} color="#999999" />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>ALL LANGUAGES</Text>
        <Text style={styles.languageCount}>
          {filteredLanguages.length}
        </Text>
      </View>

      <FlatList
        data={filteredLanguages}
        keyExtractor={item => item.code}
        renderItem={renderLanguage}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="search-outline" size={36} color="#BBBBBB" />
            <Text style={styles.emptyTitle}>No languages found</Text>
            <Text style={styles.emptySubtitle}>
              Try searching with another language name.
            </Text>
          </View>
        }
      />

      <View style={styles.bottomContainer}>
        <TouchableOpacity
  style={styles.saveButton}
  activeOpacity={0.85}
  onPress={saveLanguage}
>
  <Text style={styles.saveButtonText}>Save Language</Text>
</TouchableOpacity>
        <Text style={styles.footerText}>VYNIX · Redefining the Digital World</Text>
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    height: 58,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  backButton: {
    width: 38,
    height: 38,
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    color: '#111111',
    textAlign: 'center',
    marginRight: 38,
  },
  headerSpacer: {
    width: 0,
  },
  intro: {
    paddingHorizontal: 22,
    paddingTop: 25,
    paddingBottom: 18,
  },
  title: {
    fontSize: 25,
    fontWeight: '800',
    color: '#111111',
    letterSpacing: -0.5,
  },
  subtitle: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 21,
    color: '#777777',
  },
  searchBox: {
    height: 48,
    marginHorizontal: 20,
    marginBottom: 22,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: '#F5F5F6',
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: '#111111',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 22,
    paddingBottom: 10,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.1,
    color: '#888888',
  },
  languageCount: {
    fontSize: 12,
    color: '#999999',
  },
  listContent: {
    paddingHorizontal: 22,
    paddingBottom: 15,
  },
  languageRow: {
    minHeight: 67,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F1F1',
  },
  languageText: {
    flex: 1,
  },
  languageName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#171717',
  },
  nativeName: {
    marginTop: 4,
    fontSize: 13,
    color: '#888888',
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: 55,
  },
  emptyTitle: {
    marginTop: 14,
    fontSize: 16,
    fontWeight: '700',
    color: '#333333',
  },
  emptySubtitle: {
    marginTop: 7,
    fontSize: 13,
    color: '#999999',
  },
  bottomContainer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 15,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    backgroundColor: '#FFFFFF',
  },
  saveButton: {
    height: 50,
    borderRadius: 12,
    backgroundColor: '#EC4899',
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  footerText: {
    marginTop: 12,
    fontSize: 10,
    textAlign: 'center',
    color: '#AAAAAA',
  },
});