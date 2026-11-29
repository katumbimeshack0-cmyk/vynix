import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar,
    Platform,
} from 'react-native';

import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const COLORS = {
  white: '#FFFFFF',
  black: '#111111',
  pink: '#EC4899',
  grey: '#888888',
  lightGrey: '#F5F5F5',
  border: '#EAEAEA',
};

const categories = [
  'For You',
  'Trending',
  'Music',
  'Comedy',
  'Sports',
  'Gaming',
  'Fashion',
  'Technology',
  'Lifestyle',
  'Education',
];

const creators = [
  {
    id: '1',
    name: 'VYNIX Creators',
    username: '@vynixofficial',
  },
  {
    id: '2',
    name: 'Creative World',
    username: '@creativeworld',
  },
  {
    id: '3',
    name: 'Digital Stories',
    username: '@digitalstories',
  },
];

const exploreCategories = [
  'Music',
  'Comedy',
  'Sports',
  'Gaming',
  'Fashion',
  'Technology',
  'Lifestyle',
  'Education',
];

export default function DiscoverScreen() {
  const router = useRouter();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('For You');
  const [following, setFollowing] = useState<string[]>([]);

  const toggleFollow = (id: string) => {
    setFollowing((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* HEADER */}

      <View style={styles.header}>
        <Text style={styles.logo}>VYNIX</Text>

        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => router.push('/notifications')}
        >
          <Ionicons
            name="notifications-outline"
            size={23}
            color={COLORS.black}
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >

        {/* INTRODUCTION */}

        <Text style={styles.heading}>Discover</Text>

        <Text style={styles.description}>
          Explore new content, discover creators and find
          what interests you.
        </Text>

        {/* SEARCH */}

        <View style={styles.searchContainer}>
          <Ionicons
            name="search-outline"
            size={21}
            color={COLORS.grey}
          />

          <TextInput
            style={styles.searchInput}
            placeholder="Search creators, videos and topics"
            placeholderTextColor="#999999"
            value={search}
            onChangeText={setSearch}
            returnKeyType="search"
          />
        </View>

        {/* CATEGORY SELECTOR */}

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categories}
          contentContainerStyle={styles.categoryContent}
        >
          {categories.map((item) => {
            const active = category === item;

            return (
              <TouchableOpacity
                key={item}
                style={[
                  styles.categoryButton,
                  active && styles.activeCategory,
                ]}
                onPress={() => setCategory(item)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    active && styles.activeCategoryText,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* TRENDING */}

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Trending now
          </Text>

          <TouchableOpacity
            onPress={() => setCategory('Trending')}
          >
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.trendingCard}
          activeOpacity={0.85}
          onPress={() => router.push('./home')}
        >
          <View style={styles.trendingContent}>
            <Text style={styles.trendingEyebrow}>
              VYNIX DISCOVER
            </Text>

            <Text style={styles.trendingTitle}>
              Discover what&apos;s happening.
            </Text>

            <Text style={styles.trendingSubtitle}>
              Explore popular videos and emerging trends
              from creators around the world.
            </Text>

            <Text style={styles.exploreLink}>
              Explore videos
            </Text>
          </View>
        </TouchableOpacity>

        {/* POPULAR CREATORS */}

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Popular creators
          </Text>

          <TouchableOpacity>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>

        {creators.map((creator) => {
          const isFollowing = following.includes(creator.id);

          return (
            <View
              key={creator.id}
              style={styles.creatorCard}
            >
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {creator.name.charAt(0)}
                </Text>
              </View>

              <View style={styles.creatorInfo}>
                <Text style={styles.creatorName}>
                  {creator.name}
                </Text>

                <Text style={styles.creatorHandle}>
                  {creator.username}
                </Text>
              </View>

              <TouchableOpacity
                style={[
                  styles.followButton,
                  isFollowing && styles.followingButton,
                ]}
                onPress={() => toggleFollow(creator.id)}
              >
                <Text
                  style={[
                    styles.followText,
                    isFollowing && styles.followingText,
                  ]}
                >
                  {isFollowing ? 'Following' : 'Follow'}
                </Text>
              </TouchableOpacity>
            </View>
          );
        })}

        {/* EXPLORE CATEGORIES */}

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Explore categories
          </Text>
        </View>

        <View style={styles.grid}>
          {exploreCategories.map((item) => (
            <TouchableOpacity
              key={item}
              style={styles.gridCard}
              onPress={() => setCategory(item)}
            >
              <Text style={styles.gridText}>
                {item}
              </Text>

              <Ionicons
      name="arrow-up-right-box"
                size={19}
                color={COLORS.pink}
              />
            </TouchableOpacity>
          ))}
        </View>

      </ScrollView>

      {/* BOTTOM NAVIGATION */}

      <View style={styles.bottomNav}>

        <TouchableOpacity
          style={styles.navButton}
          onPress={() => router.push('./home')}
        >
          <Ionicons
            name="home-outline"
            size={25}
            color={COLORS.grey}
          />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navButton}
          onPress={() => {}}
        >
          <Ionicons
            name="compass"
            size={25}
            color={COLORS.pink}
          />
          <Text style={styles.activeNavText}>Explore</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navButton}
          onPress={() => router.push('/create')}
        >
          <View style={styles.createButton}>
            <Ionicons
              name="add"
              size={30}
              color={COLORS.white}
            />
          </View>
          <Text style={styles.navText}>Create</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navButton}
          onPress={() => router.push('/notifications')}
        >
          <Ionicons
            name="notifications-outline"
            size={25}
            color={COLORS.grey}
          />
          <Text style={styles.navText}>Alerts</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navButton}
          onPress={() => router.push('/profile')}
        >
          <Ionicons
            name="person-outline"
            size={25}
            color={COLORS.grey}
          />
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },

  header: {
    height: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    marginTop: 35,
  },

  logo: {
    color: COLORS.black,
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: 4,
  },

  headerButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },

  content: {
    paddingHorizontal: 22,
    paddingTop: 15,
    paddingBottom: 110,
  },

  heading: {
    color: COLORS.black,
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.8,
  },

  description: {
    color: '#777777',
    fontSize: 14,
    lineHeight: 22,
    marginTop: 8,
    marginBottom: 22,
  },

  searchContainer: {
    height: 50,
    backgroundColor: COLORS.lightGrey,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
  },

  searchInput: {
    flex: 1,
    color: COLORS.black,
    fontSize: 13,
    marginLeft: 10,
  },

  categories: {
    maxHeight: 55,
    marginTop: 20,
  },

  categoryContent: {
    alignItems: 'center',
  },

  categoryButton: {
    paddingHorizontal: 17,
    paddingVertical: 10,
    borderRadius: 22,
    backgroundColor: COLORS.lightGrey,
    marginRight: 9,
  },

  activeCategory: {
    backgroundColor: COLORS.pink,
  },

  categoryText: {
    color: '#666666',
    fontSize: 13,
    fontWeight: '600',
  },

  activeCategoryText: {
    color: COLORS.white,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 28,
    marginBottom: 14,
  },

  sectionTitle: {
    color: COLORS.black,
    fontSize: 19,
    fontWeight: '800',
  },

  seeAll: {
    color: COLORS.pink,
    fontSize: 13,
    fontWeight: '700',
  },

  trendingCard: {
    minHeight: 190,
    backgroundColor: '#171717',
    borderRadius: 16,
    justifyContent: 'center',
    padding: 22,
  },

  trendingContent: {
    width: '95%',
  },

  trendingEyebrow: {
    color: COLORS.pink,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 13,
  },

  trendingTitle: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: '800',
    lineHeight: 30,
  },

  trendingSubtitle: {
    color: '#BBBBBB',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 9,
  },

  exploreLink: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '700',
    marginTop: 17,
  },

  creatorCard: {
    minHeight: 76,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    paddingVertical: 12,
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FCE7F3',
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    color: COLORS.pink,
    fontSize: 20,
    fontWeight: '800',
  },

  creatorInfo: {
    flex: 1,
    marginLeft: 13,
  },

  creatorName: {
    color: COLORS.black,
    fontSize: 14,
    fontWeight: '700',
  },

  creatorHandle: {
    color: COLORS.grey,
    fontSize: 12,
    marginTop: 4,
  },

  followButton: {
    backgroundColor: COLORS.pink,
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 9,
  },

  followingButton: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  followText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '700',
  },

  followingText: {
    color: COLORS.black,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingBottom: 20,
  },

  gridCard: {
    width: '48%',
    minHeight: 65,
    backgroundColor: COLORS.lightGrey,
    borderRadius: 11,
    marginBottom: 12,
    paddingHorizontal: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  gridText: {
    color: COLORS.black,
    fontSize: 14,
    fontWeight: '700',
  },

  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: Platform.OS === 'android' ? 64 : 80,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: Platform.OS === 'android' ? 4 : 15,
  },

  navButton: {
    flex: 1,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },

  activeNavText: {
    color: COLORS.pink,
    fontSize: 10,
    fontWeight: '700',
    marginTop: 3,
  },

  navText: {
    color: COLORS.grey,
    fontSize: 10,
    marginTop: 3,
  },

  createButton: {
    width: 42,
    height: 30,
    borderRadius: 9,
    backgroundColor: COLORS.pink,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
