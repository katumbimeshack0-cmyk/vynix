import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  FlatList,
  StyleSheet,
  StatusBar,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const SCREEN_WIDTH = Dimensions.get('window').width;
const CARD_WIDTH = (SCREEN_WIDTH - 36) / 2;

const categories = [
  'For You',
  'Music',
  'Comedy',
  'Sports',
  'Gaming',
  'Fashion',
  'Food',
  'Travel',
  'Technology',
];

const videos = [
  {
    id: '1',
    title: 'Amazing moments you need to see',
    creator: '@creator_one',
    category: 'Music',
    views: '125K',
    image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=600',
  },
  {
    id: '2',
    title: 'The world of adventure',
    creator: '@travel_world',
    category: 'Travel',
    views: '89K',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600',
  },
  {
    id: '3',
    title: 'Creative lifestyle inspiration',
    creator: '@daily_vibes',
    category: 'Fashion',
    views: '76K',
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600',
  },
  {
    id: '4',
    title: 'Discover the beauty of nature',
    creator: '@nature_daily',
    category: 'Travel',
    views: '210K',
    image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600',
  },
  {
    id: '5',
    title: 'Technology changing the world',
    creator: '@tech_daily',
    category: 'Technology',
    views: '54K',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600',
  },
  {
    id: '6',
    title: 'Food worth discovering',
    creator: '@foodstories',
    category: 'Food',
    views: '98K',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600',
  },
];

const trendingSearches = [
  'New music',
  'Dance challenge',
  'Football highlights',
  'African creators',
  'Comedy videos',
];

export default function ExploreScreen() {
  const router = useRouter();

  const [activeCategory, setActiveCategory] = useState('For You');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredVideos = useMemo(() => {
    return videos.filter(video => {
      const matchesCategory =
        activeCategory === 'For You' ||
        video.category === activeCategory;

      const query = searchQuery.trim().toLowerCase();

      const matchesSearch =
        query === '' ||
        video.title.toLowerCase().includes(query) ||
        video.creator.toLowerCase().includes(query) ||
        video.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const renderVideo = ({ item }: { item: typeof videos[number] }) => (
    <TouchableOpacity
      style={styles.videoCard}
      activeOpacity={0.9}
    >
      <View style={styles.thumbnailContainer}>
        <Image
          source={{ uri: item.image }}
          style={styles.thumbnail}
          resizeMode="cover"
        />

        <View style={styles.viewCount}>
          <Ionicons
            name="play"
            size={11}
            color="#FFFFFF"
          />
          <Text style={styles.viewCountText}>
            {item.views}
          </Text>
        </View>
      </View>

      <Text style={styles.videoTitle} numberOfLines={2}>
        {item.title}
      </Text>

      <Text style={styles.creatorName}>
        {item.creator}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Discover</Text>

        <TouchableOpacity
          style={styles.headerIcon}
          onPress={() => router.push('/notifications')}
        >
          <Ionicons
            name="notifications-outline"
            size={24}
            color="#000000"
          />
        </TouchableOpacity>
      </View>

      {/* SEARCH BAR */}
      <View style={styles.searchContainer}>
        <Ionicons
          name="search-outline"
          size={21}
          color="#777777"
        />

        <TextInput
          style={styles.searchInput}
          placeholder="Search videos, creators and sounds"
          placeholderTextColor="#888888"
          value={searchQuery}
          onChangeText={setSearchQuery}
          returnKeyType="search"
        />

        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons
              name="close-circle"
              size={20}
              color="#888888"
            />
          </TouchableOpacity>
        )}
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {/* CATEGORY TABS */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryContainer}
        >
          {categories.map(category => (
            <TouchableOpacity
              key={category}
              onPress={() => setActiveCategory(category)}
              style={styles.categoryButton}
            >
              <Text
                style={[
                  styles.categoryText,
                  activeCategory === category &&
                    styles.activeCategoryText,
                ]}
              >
                {category}
              </Text>

              {activeCategory === category && (
                <View style={styles.categoryIndicator} />
              )}
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* TRENDING SEARCHES */}
        {searchQuery.length === 0 && activeCategory === 'For You' && (
          <View style={styles.trendingSection}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>
                Trending searches
              </Text>

              <Ionicons
                name="trending-up-outline"
                size={20}
                color="#EC4899"
              />
            </View>

            {trendingSearches.map((item, index) => (
              <TouchableOpacity
                key={item}
                style={styles.trendingRow}
                onPress={() => setSearchQuery(item)}
              >
                <Text style={styles.trendingNumber}>
                  {index + 1}
                </Text>

                <Text style={styles.trendingText}>
                  {item}
                </Text>

                <Ionicons
                  name="arrow-up-outline"
                  size={17}
                  color="#999999"
                />
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* DISCOVER VIDEOS */}
        <View style={styles.discoverSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              {searchQuery.length > 0
                ? 'Search results'
                : 'Discover videos'}
            </Text>

            <Text style={styles.resultCount}>
              {filteredVideos.length} videos
            </Text>
          </View>

          {filteredVideos.length > 0 ? (
            <FlatList
              data={filteredVideos}
              renderItem={renderVideo}
              keyExtractor={item => item.id}
              numColumns={2}
              scrollEnabled={false}
              columnWrapperStyle={styles.videoRow}
            />
          ) : (
            <View style={styles.emptyState}>
              <Ionicons
                name="search-outline"
                size={42}
                color="#BBBBBB"
              />

              <Text style={styles.emptyTitle}>
                No results found
              </Text>

              <Text style={styles.emptyDescription}>
                Try another search or explore a different category.
              </Text>
            </View>
          )}
        </View>

      </ScrollView>

      {/* BOTTOM NAVIGATION */}
      <View style={styles.bottomNav}>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.replace('./home')}
        >
          <Ionicons
            name="home-outline"
            size={25}
            color="#777777"
          />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.navItem}>
          <Ionicons
            name="compass"
            size={25}
            color="#EC4899"
          />
          <Text style={styles.activeNavText}>Discover</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push('/create')}
        >
          <Ionicons
            name="add-circle"
            size={35}
            color="#EC4899"
          />
          <Text style={styles.navText}>Create</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push('/notifications')}
        >
          <Ionicons
            name="notifications-outline"
            size={25}
            color="#777777"
          />
          <Text style={styles.navText}>Alerts</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => router.push('/profile')}
        >
          <Ionicons
            name="person-outline"
            size={25}
            color="#777777"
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
    backgroundColor: '#FFFFFF',
  },

  header: {
    height: 58,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  headerTitle: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#000000',
  },

  headerIcon: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },

  searchContainer: {
    height: 46,
    marginHorizontal: 16,
    marginTop: 5,
    marginBottom: 12,
    backgroundColor: '#F2F2F2',
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 13,
  },

  searchInput: {
    flex: 1,
    marginLeft: 10,
    color: '#000000',
    fontSize: 13,
  },

  scrollContent: {
    paddingBottom: 20,
  },

  categoryContainer: {
    paddingHorizontal: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: '#EEEEEE',
  },

  categoryButton: {
    marginRight: 23,
    paddingVertical: 13,
    position: 'relative',
  },

  categoryText: {
    fontSize: 14,
    color: '#777777',
    fontWeight: '500',
  },

  activeCategoryText: {
    color: '#000000',
    fontWeight: 'bold',
  },

  categoryIndicator: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 2.5,
    borderRadius: 3,
    backgroundColor: '#EC4899',
  },

  trendingSection: {
    paddingHorizontal: 17,
    paddingTop: 21,
    paddingBottom: 12,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#000000',
  },

  trendingRow: {
    height: 43,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 0.5,
    borderBottomColor: '#EEEEEE',
  },

  trendingNumber: {
    width: 28,
    fontSize: 14,
    color: '#999999',
    fontWeight: '600',
  },

  trendingText: {
    flex: 1,
    fontSize: 14,
    color: '#222222',
    fontWeight: '500',
  },

  discoverSection: {
    paddingHorizontal: 12,
    paddingTop: 20,
  },

  resultCount: {
    fontSize: 11,
    color: '#999999',
  },

  videoRow: {
    justifyContent: 'space-between',
  },

  videoCard: {
    width: CARD_WIDTH,
    marginBottom: 19,
  },

  thumbnailContainer: {
    width: '100%',
    height: 205,
    borderRadius: 7,
    overflow: 'hidden',
    backgroundColor: '#F1F1F1',
  },

  thumbnail: {
    width: '100%',
    height: '100%',
  },

  viewCount: {
    position: 'absolute',
    left: 9,
    bottom: 9,
    flexDirection: 'row',
    alignItems: 'center',
  },

  viewCountText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
    marginLeft: 4,
  },

  videoTitle: {
    color: '#111111',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 8,
    lineHeight: 18,
  },

  creatorName: {
    color: '#888888',
    fontSize: 11,
    marginTop: 5,
  },

  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
    paddingVertical: 65,
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#222222',
    marginTop: 15,
  },

  emptyDescription: {
    fontSize: 13,
    color: '#888888',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 19,
  },

  bottomNav: {
    height: 72,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 0.7,
    borderTopColor: '#EEEEEE',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingBottom: 5,
  },

  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },

  navText: {
    fontSize: 10,
    color: '#777777',
  },

  activeNavText: {
    fontSize: 10,
    color: '#EC4899',
    fontWeight: 'bold',
  },
});
