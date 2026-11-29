import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from 'react-native';
import { Stack, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ShopScreen() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

const categories = [
  'All',
  'Fashion',
  'Electronics',
  'Beauty',
  'Home',
  'Sports',
  'Food',
  'Accessories',
  'Lifestyle',
];

  return (
    <SafeAreaView
      style={styles.container}
      edges={['top', 'bottom', 'left', 'right']}
    >
      <Stack.Screen
        options={{
          headerShown: false,
        }}
      />

      <StatusBar style="dark" />

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Ionicons
            name="arrow-back"
            size={23}
            color="#111111"
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>VYNIX SHOP</Text>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >
        {/* SHOP INTRODUCTION */}
        <View style={styles.introSection}>
          <Text style={styles.eyebrow}>DISCOVER SOMETHING NEW</Text>

          <Text style={styles.title}>
            Shop on VYNIX
          </Text>

          <Text style={styles.subtitle}>
            Discover products from sellers and creators across VYNIX.
          </Text>
        </View>

        {/* SEARCH */}
        <View style={styles.searchContainer}>
          <Ionicons
            name="search-outline"
            size={21}
            color="#888888"
          />

          <TextInput
            style={styles.searchInput}
            placeholder="Search products..."
            placeholderTextColor="#999999"
            value={search}
            onChangeText={setSearch}
            returnKeyType="search"
            autoCapitalize="none"
          />

          {search.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearch('')}
              activeOpacity={0.7}
            >
              <Ionicons
                name="close-circle"
                size={19}
                color="#999999"
              />
            </TouchableOpacity>
          )}
        </View>
        {/* PRODUCT CATEGORIES */}
<View style={styles.categoriesSection}>
  <Text style={styles.sectionTitle}>EXPLORE CATEGORIES</Text>

  <ScrollView
    horizontal
    showsHorizontalScrollIndicator={false}
    contentContainerStyle={styles.categoriesList}
  >
    {categories.map((category) => {
      const isSelected = selectedCategory === category;

      return (
        <TouchableOpacity
          key={category}
          style={[
            styles.categoryButton,
            isSelected && styles.categoryButtonActive,
          ]}
          onPress={() => setSelectedCategory(category)}
          activeOpacity={0.8}
        >
          <Text
            style={[
              styles.categoryText,
              isSelected && styles.categoryTextActive,
            ]}
          >
            {category}
          </Text>
        </TouchableOpacity>
      );
    })}
  </ScrollView>
</View>

        {/* CONTENT PLACEHOLDER */}
        <View style={styles.emptySection}>
          <View style={styles.emptyIcon}>
            <Ionicons
              name="storefront-outline"
              size={34}
              color="#EC4899"
            />
          </View>

          <Text style={styles.emptyTitle}>
            Your shopping experience starts here
          </Text>

          <Text style={styles.emptyDescription}>
                     We&apos;re preparing the VYNIX marketplace for products,
            categories and shopping discoveries.
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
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
    width: 42,
    height: 42,
    justifyContent: 'center',
  },

  headerTitle: {
    flex: 1,
    textAlign: 'center',
    color: '#111111',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 1,
  },

  headerSpacer: {
    width: 42,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },

  introSection: {
    paddingTop: 27,
    paddingBottom: 22,
  },

  eyebrow: {
    color: '#EC4899',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.3,
  },

  title: {
    color: '#111111',
    fontSize: 27,
    fontWeight: '800',
    marginTop: 9,
  },

  subtitle: {
    color: '#777777',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8,
  },

  searchContainer: {
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7F7F8',
    borderRadius: 12,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },

  searchInput: {
    flex: 1,
    height: '100%',
    marginLeft: 10,
    color: '#111111',
    fontSize: 14,
  },

  emptySection: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 75,
    paddingBottom: 45,
  },

  emptyIcon: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: '#FFF1F7',
    alignItems: 'center',
    justifyContent: 'center',
  },

  emptyTitle: {
    color: '#171717',
    fontSize: 16,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 20,
  },

  emptyDescription: {
    color: '#888888',
    fontSize: 13,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 9,
  },
  categoriesSection: {
  marginTop: 28,
},

sectionTitle: {
  color: '#777777',
  fontSize: 11,
  fontWeight: '800',
  letterSpacing: 1,
  marginBottom: 14,
},

categoriesList: {
  paddingRight: 10,
},

categoryButton: {
  paddingHorizontal: 17,
  height: 38,
  borderRadius: 20,
  borderWidth: 1,
  borderColor: '#EAEAEA',
  backgroundColor: '#FFFFFF',
  alignItems: 'center',
  justifyContent: 'center',
  marginRight: 9,
},

categoryButtonActive: {
  backgroundColor: '#EC4899',
  borderColor: '#EC4899',
},

categoryText: {
  color: '#555555',
  fontSize: 12,
  fontWeight: '600',
},

categoryTextActive: {
  color: '#FFFFFF',
  fontWeight: '700',
},
});