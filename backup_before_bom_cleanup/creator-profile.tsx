import React, { useCallback, useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar,
  Alert,
  Share,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useRouter, useFocusEffect } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

type CreatorTab = 'videos' | 'reposts' | 'liked' | 'about';

const CREATOR_ID = 'vynix_creator';

export default function CreatorProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [following, setFollowing] = useState(false);
  const [activeTab, setActiveTab] =
    useState<CreatorTab>('videos');

  useFocusEffect(
    useCallback(() => {
      let active = true;

      const loadFollowing = async () => {
        try {
          const saved = await AsyncStorage.getItem(
            'vynix_following_v1'
          );

          const creatorIds: string[] = saved
            ? JSON.parse(saved)
            : [];

          if (active) {
            setFollowing(
              creatorIds.includes(CREATOR_ID)
            );
          }
        } catch {
          console.log('Unable to load creator relationship.');
        }
      };

      loadFollowing();

      return () => {
        active = false;
      };
    }, [])
  );

  const toggleFollow = async () => {
    try {
      const saved = await AsyncStorage.getItem(
        'vynix_following_v1'
      );

      const creatorIds: string[] = saved
        ? JSON.parse(saved)
        : [];

      const alreadyFollowing =
        creatorIds.includes(CREATOR_ID);

      const updatedIds = alreadyFollowing
        ? creatorIds.filter(id => id !== CREATOR_ID)
        : [...creatorIds, CREATOR_ID];

      await AsyncStorage.setItem(
        'vynix_following_v1',
        JSON.stringify(updatedIds)
      );

      setFollowing(
        updatedIds.includes(CREATOR_ID)
      );
    } catch {
      Alert.alert(
        'Unable to update',
        'Please try again.'
      );
    }
  };

  const shareProfile = async () => {
    try {
      await Share.share({
        message:
          'Check out @vynix_creator on VYNIX!',
      });
    } catch {
      Alert.alert(
        'Unable to share',
        'Please try again.'
      );
    }
  };

  const tabs = [
    {
      id: 'videos' as CreatorTab,
      icon: 'grid-outline' as const,
      label: 'Videos',
    },
    {
      id: 'reposts' as CreatorTab,
      icon: 'repeat-outline' as const,
      label: 'Reposts',
    },
    {
      id: 'liked' as CreatorTab,
      icon: 'heart-outline' as const,
      label: 'Liked',
    },
    {
      id: 'about' as CreatorTab,
      icon: 'information-circle-outline' as const,
      label: 'About',
    },
  ];

  const emptyContent: Record<
    CreatorTab,
    { title: string; subtitle: string; icon: any }
  > = {
    videos: {
      title: 'No videos yet',
      subtitle:
        'This creator has not shared any videos.',
      icon: 'videocam-outline',
    },
    reposts: {
      title: 'No reposts yet',
      subtitle:
        'Reposted videos will appear here.',
      icon: 'repeat-outline',
    },
    liked: {
      title: 'No liked videos yet',
      subtitle:
        'There are no public liked videos to display.',
      icon: 'heart-outline',
    },
    about: {
      title: 'About this creator',
      subtitle:
        'VYNIX Creator â€” Redefining the Digital World.',
      icon: 'person-outline',
    },
  };

  const currentContent = emptyContent[activeTab];

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: insets.top,
        },
      ]}
    >
      <StatusBar barStyle="dark-content" />

      {/* HEADER */}

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Ionicons
            name="arrow-back"
            size={25}
            color="#161616"
          />
        </TouchableOpacity>

        <Text style={styles.logo}>VYNIX</Text>

        <TouchableOpacity
          style={styles.headerButton}
          onPress={shareProfile}
          activeOpacity={0.7}
        >
          <Ionicons
            name="ellipsis-horizontal"
            size={25}
            color="#161616"
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {/* PROFILE PHOTO */}

        <View style={styles.avatarSection}>
          <View style={styles.outerStoryRing}>
            <View style={styles.innerStoryRing}>
              <View style={styles.avatar}>
                <Ionicons
                  name="person-outline"
                  size={43}
                  color="#A1A1AA"
                />
              </View>
            </View>
          </View>
        </View>

        {/* IDENTITY */}

        <View style={styles.identity}>
          <Text style={styles.displayName}>
            VYNIX Creator
          </Text>

          <Text style={styles.username}>
            @vynix_creator
          </Text>
        </View>

        {/* STATISTICS */}

        <View style={styles.stats}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              â€”
            </Text>

            <Text style={styles.statLabel}>
              Following
            </Text>
          </View>

          <View style={styles.statDivider} />

          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              {following ? '1' : '0'}
            </Text>

            <Text style={styles.statLabel}>
              Followers
            </Text>
          </View>

          <View style={styles.statDivider} />

          <View style={styles.statItem}>
            <Text style={styles.statNumber}>
              â€”
            </Text>

            <Text style={styles.statLabel}>
              Likes
            </Text>
          </View>
        </View>

        {/* BIO */}

        <View style={styles.bioSection}>
          <Text style={styles.bio}>
            Welcome to VYNIX. Redefining the Digital World.
          </Text>
        </View>

        {/* PROFILE ACTIONS */}

        <View style={styles.profileButtons}>
          <TouchableOpacity
            style={[
              styles.followButton,
              following && styles.followingButton,
            ]}
            activeOpacity={0.85}
            onPress={toggleFollow}
          >
            <Ionicons
              name={
                following
                  ? 'checkmark'
                  : 'person-add-outline'
              }
              size={17}
              color={following ? '#EC4899' : '#FFFFFF'}
            />

            <Text
              style={[
                styles.followButtonText,
                following && styles.followingButtonText,
              ]}
            >
              {following ? 'Following' : 'Follow'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.shareButton}
            activeOpacity={0.85}
            onPress={shareProfile}
          >
            <Ionicons
              name="share-outline"
              size={17}
              color="#EC4899"
            />

            <Text style={styles.shareButtonText}>
              Share profile
            </Text>
          </TouchableOpacity>
        </View>

        {/* CONTENT TABS */}

        <View style={styles.tabs}>
          {tabs.map(tab => {
            const isActive =
              activeTab === tab.id;

            return (
              <TouchableOpacity
                key={tab.id}
                style={styles.tab}
                activeOpacity={0.7}
                onPress={() => setActiveTab(tab.id)}
              >
                <Ionicons
                  name={tab.icon}
                  size={24}
                  color={
                    isActive ? '#161616' : '#A1A1AA'
                  }
                />

                <Text
                  style={[
                    styles.tabLabel,
                    isActive && styles.activeTabLabel,
                  ]}
                >
                  {tab.label}
                </Text>

                {isActive && (
                  <View style={styles.activeLine} />
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* EMPTY CONTENT */}

        <View style={styles.emptyGrid}>
          <View style={styles.emptyIconContainer}>
            <Ionicons
              name={currentContent.icon}
              size={34}
              color="#EC4899"
            />
          </View>

          <Text style={styles.emptyTitle}>
            {currentContent.title}
          </Text>

          <Text style={styles.emptySubtitle}>
            {currentContent.subtitle}
          </Text>
        </View>

        <View style={{ height: 25 }} />

      </ScrollView>

      {/* BOTTOM NAVIGATION */}

      <View
        style={[
          styles.bottomNav,
          {
            height: 65 + insets.bottom,
            paddingBottom: insets.bottom,
          },
        ]}
      >
        <TouchableOpacity
          style={styles.navButton}
          onPress={() => router.push('./home')}
        >
          <Ionicons
            name="home-outline"
            size={23}
            color="#777777"
          />

          <Text style={styles.navText}>
            Home
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navButton}
          onPress={() => router.push('/explore')}
        >
          <Ionicons
            name="compass-outline"
            size={23}
            color="#777777"
          />

          <Text style={styles.navText}>
            Discover
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.createButton}
          onPress={() => router.push('/create')}
        >
          <Ionicons
            name="add"
            size={29}
            color="#FFFFFF"
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navButton}
          onPress={() => router.push('/notifications')}
        >
          <Ionicons
            name="notifications-outline"
            size={23}
            color="#777777"
          />

          <Text style={styles.navText}>
            Alerts
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navButton}
          onPress={() => router.push('/profile')}
        >
          <Ionicons
            name="person-outline"
            size={23}
            color="#777777"
          />

          <Text style={styles.navText}>
            Profile
          </Text>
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

  scrollContent: {
    paddingBottom: 10,
  },

  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },

  headerButton: {
    width: 35,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },

  logo: {
    color: '#161616',
    fontSize: 19,
    fontWeight: '900',
    letterSpacing: 1.5,
  },

  avatarSection: {
    alignItems: 'center',
    marginTop: 25,
  },

  outerStoryRing: {
    width: 116,
    height: 116,
    borderRadius: 58,
    borderWidth: 3,
    borderColor: '#EC4899',
    alignItems: 'center',
    justifyContent: 'center',
  },

  innerStoryRing: {
    width: 106,
    height: 106,
    borderRadius: 53,
    borderWidth: 3,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatar: {
    width: 98,
    height: 98,
    borderRadius: 49,
    backgroundColor: '#F4F4F5',
    alignItems: 'center',
    justifyContent: 'center',
  },

  identity: {
    alignItems: 'center',
    marginTop: 15,
  },

  displayName: {
    color: '#161616',
    fontSize: 21,
    fontWeight: '700',
  },

  username: {
    color: '#777777',
    fontSize: 13,
    marginTop: 5,
  },

  stats: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
    paddingHorizontal: 35,
  },

  statItem: {
    flex: 1,
    alignItems: 'center',
  },

  statNumber: {
    color: '#161616',
    fontSize: 18,
    fontWeight: '700',
  },

  statLabel: {
    color: '#777777',
    fontSize: 12,
    marginTop: 5,
  },

  statDivider: {
    width: 1,
    height: 31,
    backgroundColor: '#EEEEEE',
  },

  bioSection: {
    alignItems: 'center',
    paddingHorizontal: 30,
    marginTop: 20,
  },

  bio: {
    color: '#444444',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
  },

  profileButtons: {
    flexDirection: 'row',
    gap: 11,
    paddingHorizontal: 22,
    marginTop: 23,
  },

  followButton: {
    flex: 1,
    height: 44,
    backgroundColor: '#EC4899',
    borderRadius: 9,
    flexDirection: 'row',
    gap: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },

  followingButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EC4899',
  },

  followButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },

  followingButtonText: {
    color: '#EC4899',
  },

  shareButton: {
    flex: 1,
    height: 44,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EC4899',
    borderRadius: 9,
    flexDirection: 'row',
    gap: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },

  shareButtonText: {
    color: '#EC4899',
    fontSize: 13,
    fontWeight: '700',
  },

  tabs: {
    height: 64,
    flexDirection: 'row',
    marginTop: 25,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },

  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },

  tabLabel: {
    color: '#A1A1AA',
    fontSize: 10,
    fontWeight: '500',
  },

  activeTabLabel: {
    color: '#161616',
    fontWeight: '700',
  },

  activeLine: {
    position: 'absolute',
    bottom: 0,
    width: '48%',
    height: 2.5,
    backgroundColor: '#EC4899',
    borderRadius: 3,
  },

  emptyGrid: {
    minHeight: 245,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 25,
  },

  emptyIconContainer: {
    width: 67,
    height: 67,
    borderRadius: 34,
    backgroundColor: '#FCE7F3',
    alignItems: 'center',
    justifyContent: 'center',
  },

  emptyTitle: {
    color: '#222222',
    fontSize: 16,
    fontWeight: '700',
    marginTop: 16,
    textAlign: 'center',
  },

  emptySubtitle: {
    color: '#999999',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 7,
    lineHeight: 19,
  },

  bottomNav: {
    height: 65,
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },

  navButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },

  navText: {
    color: '#777777',
    fontSize: 10,
    fontWeight: '500',
  },

  createButton: {
    width: 43,
    height: 34,
    borderRadius: 9,
    backgroundColor: '#EC4899',
    alignItems: 'center',
    justifyContent: 'center',
  },

});
