
import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar,
  Share,
  Image,
  Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { useRouter, useFocusEffect } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

type ProfileTab = 'videos' | 'favourites' | 'drafts' | 'liked';

type ProfileData = {
  displayName: string;
  username: string;
  following: number | null;
  followers: number | null;
  likes: number | null;
  bio: string;
  website: string;
};

type SavedProfile = Partial<ProfileData> & {
  profileImage?: string | null;
};

type ProfileTabContent = {
  title: string;
  subtitle: string;
  icon: React.ComponentProps<typeof Ionicons>['name'];
};

const PROFILE_STORAGE_KEY = 'vynix_user_profile_v1';
const FOLLOWING_STORAGE_KEY = 'vynix_following_v1';

const initialProfile: ProfileData = {
  displayName: '',
  username: '',
  following: null,
  followers: null,
  likes: null,
  bio: '',
  website: '',
};

const tabs: {
  id: ProfileTab;
  icon: React.ComponentProps<typeof Ionicons>['name'];
  label: string;
}[] = [
  {
    id: 'videos',
    icon: 'grid-outline',
    label: 'Videos',
  },
  {
    id: 'favourites',
    icon: 'bookmark-outline',
    label: 'Saved',
  },
  {
    id: 'drafts',
    icon: 'time-outline',
    label: 'Drafts',
  },
  {
    id: 'liked',
    icon: 'heart-outline',
    label: 'Liked',
  },
];

const emptyContent: Record<ProfileTab, ProfileTabContent> = {
  videos: {
    title: 'Your creative journey starts here',
    subtitle: 'Share your first video with the world.',
    icon: 'videocam-outline',
  },
  favourites: {
    title: 'Nothing saved yet',
    subtitle: 'Videos you save will appear here.',
    icon: 'bookmark-outline',
  },
  drafts: {
    title: 'No drafts yet',
    subtitle: 'Your unfinished creations will appear here.',
    icon: 'time-outline',
  },
  liked: {
    title: 'No liked videos yet',
    subtitle: 'Videos you like will appear here.',
    icon: 'heart-outline',
  },
};

export default function ProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [activeTab, setActiveTab] = useState<ProfileTab>('videos');

  const [profileImage, setProfileImage] = useState<string | null>(null);

  const [profile, setProfile] = useState<ProfileData>(initialProfile);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const loadProfile = async () => {
        try {
          const saved = await AsyncStorage.getItem(PROFILE_STORAGE_KEY);

          if (saved) {
            const data = JSON.parse(saved) as SavedProfile;

            if (isActive) {
              setProfile(previous => ({
                ...previous,
                displayName: data.displayName || '',
                username: data.username || '',
                bio: data.bio || '',
                website: data.website || '',
              }));

              setProfileImage(data.profileImage || null);
            }
          } else if (isActive) {
            setProfileImage(null);
          }

          const savedFollowing = await AsyncStorage.getItem(
            FOLLOWING_STORAGE_KEY
          );

          const parsedFollowing: unknown = savedFollowing
            ? JSON.parse(savedFollowing)
            : [];

          const creatorIds = Array.isArray(parsedFollowing)
            ? parsedFollowing
            : [];

          if (isActive) {
            setProfile(previous => ({
              ...previous,
              following: creatorIds.length,
            }));
          }
        } catch {
          console.log('Unable to load saved VYNIX profile.');
        }
      };

      loadProfile();

      return () => {
        isActive = false;
      };
    }, [])
  );

  const displayCount = (value: number | null): string => {
    return value === null ? '—' : value.toLocaleString();
  };

  const pickProfilePhoto = async () => {
    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          'Permission required',
          'Please allow VYNIX to access your photos.'
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (result.canceled) {
        return;
      }

      const photoUri = result.assets[0]?.uri;

      if (!photoUri) {
        return;
      }

      const savedProfile = await AsyncStorage.getItem(
        PROFILE_STORAGE_KEY
      );

      const profileData: SavedProfile = savedProfile
        ? JSON.parse(savedProfile)
        : {};

      await AsyncStorage.setItem(
        PROFILE_STORAGE_KEY,
        JSON.stringify({
          ...profileData,
          profileImage: photoUri,
        })
      );

      setProfileImage(photoUri);

      Alert.alert(
        'Success',
        'Your profile photo has been updated.'
      );
    } catch {
      Alert.alert(
        'Error',
        'Unable to save your profile photo. Please try again.'
      );
    }
  };

  const pickStory = async () => {
    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          'Permission required',
          'Please allow VYNIX to access your media.'
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images', 'videos'],
        quality: 0.8,
      });

      if (!result.canceled) {
        Alert.alert(
          'Story selected',
          'Your media is selected. Story publishing will be connected next.'
        );
      }
    } catch {
      Alert.alert(
        'Error',
        'Unable to open your media library. Please try again.'
      );
    }
  };

  const openProfileMenu = () => {
    Alert.alert('Profile photo', 'Choose an action', [
      {
        text: 'Change profile photo',
        onPress: pickProfilePhoto,
      },
      {
        text: 'Add story',
        onPress: pickStory,
      },
      {
        text: 'Cancel',
        style: 'cancel',
      },
    ]);
  };

  const openMenu = () => {
    router.push('/menu');
  };

  const shareProfile = async () => {
    try {
      await Share.share({
        message: 'Check out my profile on VYNIX!',
      });
    } catch {
      Alert.alert('Unable to share', 'Please try again.');
    }
  };

  const currentContent = emptyContent[activeTab];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* HEADER */}

        <View style={styles.header}>
          <Text style={styles.logo}>VYNIX</Text>

          <View style={styles.headerActions}>
            <TouchableOpacity
              style={styles.headerButton}
              onPress={() => router.push('/notifications')}
              activeOpacity={0.7}
            >
              <Ionicons
                name="notifications-outline"
                size={25}
                color="#161616"
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.headerButton}
              onPress={openMenu}
              activeOpacity={0.7}
            >
              <Ionicons
                name="menu-outline"
                size={27}
                color="#161616"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* PROFILE PHOTO */}

        <View style={styles.avatarSection}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={openProfileMenu}
            style={styles.outerStoryRing}
          >
            <View style={styles.innerStoryRing}>
              <View style={styles.avatar}>
                {profileImage ? (
                  <Image
                    source={{ uri: profileImage }}
                    style={styles.avatarImage}
                  />
                ) : (
                  <Ionicons
                    name="person-outline"
                    size={43}
                    color="#A1A1AA"
                  />
                )}
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cameraButton}
            onPress={openProfileMenu}
            activeOpacity={0.8}
          >
            <Ionicons
              name="camera-outline"
              size={17}
              color="#FFFFFF"
            />
          </TouchableOpacity>
        </View>

        {/* IDENTITY */}

        <View style={styles.identity}>
          <Text style={styles.displayName}>
            {profile.displayName || 'Your Name'}
          </Text>

          <Text style={styles.username}>
            {profile.username
              ? `@${profile.username}`
              : '@username'}
          </Text>
        </View>

        {/* STATISTICS */}

        <View style={styles.stats}>
          <TouchableOpacity
            style={styles.statItem}
            activeOpacity={0.7}
          >
            <Text style={styles.statNumber}>
              {displayCount(profile.following)}
            </Text>
            <Text style={styles.statLabel}>Following</Text>
          </TouchableOpacity>

          <View style={styles.statDivider} />

          <TouchableOpacity
            style={styles.statItem}
            activeOpacity={0.7}
          >
            <Text style={styles.statNumber}>
              {displayCount(profile.followers)}
            </Text>
            <Text style={styles.statLabel}>Followers</Text>
          </TouchableOpacity>

          <View style={styles.statDivider} />

          <TouchableOpacity
            style={styles.statItem}
            activeOpacity={0.7}
          >
            <Text style={styles.statNumber}>
              {displayCount(profile.likes)}
            </Text>
            <Text style={styles.statLabel}>Likes</Text>
          </TouchableOpacity>
        </View>

        {/* BIO */}

        <View style={styles.bioSection}>
          {profile.bio ? (
            <Text style={styles.bio}>{profile.bio}</Text>
          ) : (
            <TouchableOpacity
              onPress={() => router.push('/edit-profile')}
              activeOpacity={0.7}
            >
              <Text style={styles.bioPlaceholder}>
                Add a bio to introduce yourself
              </Text>
            </TouchableOpacity>
          )}

          {profile.website ? (
            <Text style={styles.website}>
              {profile.website}
            </Text>
          ) : null}
        </View>

        {/* PROFILE ACTIONS */}

        <View style={styles.profileButtons}>
          <TouchableOpacity
            style={styles.editButton}
            activeOpacity={0.85}
            onPress={() => router.push('/edit-profile')}
          >
            <Ionicons
              name="create-outline"
              size={17}
              color="#FFFFFF"
            />
            <Text style={styles.editButtonText}>
              Edit profile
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
            const isActive = activeTab === tab.id;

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
                  color={isActive ? '#161616' : '#A1A1AA'}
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

          {activeTab === 'videos' && (
            <TouchableOpacity
              style={styles.createVideoButton}
              onPress={() => router.push('/create')}
              activeOpacity={0.85}
            >
              <Ionicons
                name="add"
                size={19}
                color="#FFFFFF"
              />
              <Text style={styles.createVideoText}>
                Create video
              </Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.bottomSpacer} />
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
          activeOpacity={0.7}
        >
          <Ionicons
            name="home-outline"
            size={23}
            color="#777777"
          />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navButton}
          onPress={() => router.push('/explore')}
          activeOpacity={0.7}
        >
          <Ionicons
            name="compass-outline"
            size={23}
            color="#777777"
          />
          <Text style={styles.navText}>Discover</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.createButton}
          onPress={() => router.push('/create')}
          activeOpacity={0.85}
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
          activeOpacity={0.7}
        >
          <Ionicons
            name="notifications-outline"
            size={23}
            color="#777777"
          />
          <Text style={styles.navText}>Alerts</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navButton}
          activeOpacity={0.7}
        >
          <Ionicons
            name="person"
            size={23}
            color="#EC4899"
          />
          <Text style={styles.activeNavText}>Profile</Text>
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
    paddingBottom: 15,
  },

  bottomSpacer: {
    height: 25,
  },

  header: {
    height: 60,
    paddingHorizontal: 21,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  logo: {
    color: '#161616',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 2.5,
  },

  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 19,
  },

  headerButton: {
    width: 32,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarSection: {
    alignItems: 'center',
    marginTop: 17,
  },

  outerStoryRing: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: '#FCE7F3',
    alignItems: 'center',
    justifyContent: 'center',
  },

  innerStoryRing: {
    width: 106,
    height: 106,
    borderRadius: 53,
    backgroundColor: '#EC4899',
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#F4F4F5',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },

  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 50,
  },

  cameraButton: {
    position: 'absolute',
    bottom: 0,
    marginLeft: 75,
    width: 33,
    height: 33,
    borderRadius: 17,
    backgroundColor: '#EC4899',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  identity: {
    alignItems: 'center',
    marginTop: 14,
  },

  displayName: {
    color: '#161616',
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.4,
  },

  username: {
    color: '#777777',
    fontSize: 13,
    marginTop: 5,
  },

  stats: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 23,
  },

  statItem: {
    width: '29%',
    alignItems: 'center',
  },

  statNumber: {
    color: '#161616',
    fontSize: 20,
    fontWeight: '800',
  },

  statLabel: {
    color: '#777777',
    fontSize: 12,
    marginTop: 5,
  },

  statDivider: {
    width: 1,
    height: 31,
    backgroundColor: '#EAEAEA',
  },

  bioSection: {
    alignItems: 'center',
    paddingHorizontal: 30,
    marginTop: 21,
  },

  bio: {
    color: '#333333',
    textAlign: 'center',
    fontSize: 13,
    lineHeight: 21,
  },

  bioPlaceholder: {
    color: '#EC4899',
    textAlign: 'center',
    fontSize: 13,
    fontWeight: '600',
  },

  website: {
    color: '#EC4899',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 9,
  },

  profileButtons: {
    flexDirection: 'row',
    gap: 11,
    paddingHorizontal: 22,
    marginTop: 23,
  },

  editButton: {
    flex: 1,
    height: 44,
    backgroundColor: '#EC4899',
    borderRadius: 9,
    flexDirection: 'row',
    gap: 7,
    alignItems: 'center',
    justifyContent: 'center',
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

  editButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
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

  createVideoButton: {
    height: 39,
    paddingHorizontal: 17,
    backgroundColor: '#EC4899',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    marginTop: 17,
  },

  createVideoText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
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
  },

  activeNavText: {
    color: '#EC4899',
    fontSize: 10,
    fontWeight: '700',
  },

  createButton: {
    width: 43,
    height: 33,
    borderRadius: 8,
    backgroundColor: '#EC4899',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
