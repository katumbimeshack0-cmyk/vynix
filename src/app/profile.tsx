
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
  Modal,
  TextInput,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import * as Linking from 'expo-linking';
import { useRouter, useFocusEffect } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { VideoView, useVideoPlayer } from 'expo-video';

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

type SavedStory = {
  uri: string;
  type: 'image' | 'video';
};

type ProfileTabContent = {
  title: string;
  subtitle: string;
  icon: React.ComponentProps<typeof Ionicons>['name'];
};

const PROFILE_STORAGE_KEY = 'vynix_user_profile_v1';
const FOLLOWING_STORAGE_KEY = 'vynix_following_v1';
const STORY_STORAGE_KEY = 'vynix_user_story_v1';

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
  { id: 'videos', icon: 'grid-outline', label: 'Videos' },
  { id: 'favourites', icon: 'bookmark-outline', label: 'Saved' },
  { id: 'drafts', icon: 'time-outline', label: 'Drafts' },
  { id: 'liked', icon: 'heart-outline', label: 'Liked' },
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

function StoryVideo({ uri }: { uri: string }) {
  const player = useVideoPlayer(uri, playerInstance => {
    playerInstance.loop = true;
    playerInstance.play();
  });

  return (
    <VideoView
      player={player}
      style={styles.storyMedia}
      nativeControls
      contentFit="contain"
    />
  );
}

export default function ProfileScreen() {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<ProfileTab>('videos');
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [profile, setProfile] = useState<ProfileData>(initialProfile);

  const [story, setStory] = useState<SavedStory | null>(null);
  const [showStory, setShowStory] = useState(false);
  const [showQrCode, setShowQrCode] = useState(false);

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

          const savedStory = await AsyncStorage.getItem(STORY_STORAGE_KEY);

          if (isActive) {
            setProfile(previous => ({
              ...previous,
              following: creatorIds.length,
            }));

            setStory(
              savedStory ? (JSON.parse(savedStory) as SavedStory) : null
            );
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

      if (result.canceled) return;

      const photoUri = result.assets[0]?.uri;
      if (!photoUri) return;

      const savedProfile = await AsyncStorage.getItem(PROFILE_STORAGE_KEY);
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

      Alert.alert('Success', 'Your profile photo has been updated.');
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

      if (result.canceled) return;

      const asset = result.assets[0];
      if (!asset?.uri) return;

      const newStory: SavedStory = {
        uri: asset.uri,
        type: asset.type === 'video' ? 'video' : 'image',
      };

      await AsyncStorage.setItem(
        STORY_STORAGE_KEY,
        JSON.stringify(newStory)
      );

      setStory(newStory);

      Alert.alert(
        'Story saved',
        'Your story is saved on this device. Story publishing to other users will require the VYNIX backend.'
      );
    } catch {
      Alert.alert(
        'Error',
        'Unable to save your story. Please try again.'
      );
    }
  };

  const removeStory = async () => {
    try {
      await AsyncStorage.removeItem(STORY_STORAGE_KEY);
      setStory(null);
      setShowStory(false);
    } catch {
      Alert.alert('Error', 'Unable to remove your story.');
    }
  };

  const openProfileMenu = () => {
    const options: {
      text: string;
      onPress?: () => void;
      style?: 'cancel' | 'destructive';
    }[] = [
      {
        text: 'Change profile photo',
        onPress: pickProfilePhoto,
      },
      {
        text: 'Add story',
        onPress: pickStory,
      },
    ];

    if (story) {
      options.push({
        text: 'View story',
        onPress: () => setShowStory(true),
      });

      options.push({
        text: 'Remove story',
        style: 'destructive',
        onPress: removeStory,
      });
    }

    options.push({
      text: 'Cancel',
      style: 'cancel',
    });

    Alert.alert('Profile photo', 'Choose an action', options);
  };

  const openMenu = () => {
    router.push('/menu');
  };

  const getProfileLink = () => {
    const username = profile.username.trim();

    const path = username
      ? `/profile?username=${encodeURIComponent(username)}`
      : '/profile';

    return Linking.createURL(path);
  };

  const shareProfile = async () => {
    try {
      const profileLink = getProfileLink();

      await Share.share({
        message: `Check out ${profile.displayName || 'my'} profile on VYNIX!\n${profileLink}`,
        url: profileLink,
      });
    } catch {
      Alert.alert('Unable to share', 'Please try again.');
    }
  };

  const currentContent = emptyContent[activeTab];

  const profileLink = getProfileLink();

  const qrCodeUrl =
    'https://api.qrserver.com/v1/create-qr-code/?size=320x320&data=' +
    encodeURIComponent(profileLink);

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* HEADER - LOGO REMOVED FOR MORE SPACE */}

        <View style={styles.header}>
          <View style={styles.headerSpacer} />

          <View style={styles.headerActions}>
            <TouchableOpacity
              style={styles.headerButton}
              onPress={() => router.push('/notifications')}
              activeOpacity={0.7}
              accessibilityRole="button"
              accessibilityLabel="Alerts"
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
              accessibilityRole="button"
              accessibilityLabel="Open menu"
            >
              <Ionicons
                name="menu-outline"
                size={28}
                color="#161616"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* PROFILE PHOTO AND STORY RING */}

        <View style={styles.avatarSection}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => {
              if (story) {
                setShowStory(true);
              } else {
                openProfileMenu();
              }
            }}
            style={[
              styles.outerStoryRing,
              story ? styles.storyRingActive : styles.storyRingDefault,
            ]}
            accessibilityRole="button"
            accessibilityLabel={
              story ? 'View your story' : 'Profile photo options'
            }
          >
            <View
              style={[
                styles.innerStoryRing,
                story ? styles.innerStoryRingActive : styles.innerStoryRingDefault,
              ]}
            >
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
            accessibilityRole="button"
            accessibilityLabel="Change profile photo or add story"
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
            {profile.username ? `@${profile.username}` : '@username'}
          </Text>
        </View>

        {/* STATISTICS */}

        <View style={styles.stats}>
          <TouchableOpacity style={styles.statItem} activeOpacity={0.7}>
            <Text style={styles.statNumber}>
              {displayCount(profile.following)}
            </Text>
            <Text style={styles.statLabel}>Following</Text>
          </TouchableOpacity>

          <View style={styles.statDivider} />

          <TouchableOpacity style={styles.statItem} activeOpacity={0.7}>
            <Text style={styles.statNumber}>
              {displayCount(profile.followers)}
            </Text>
            <Text style={styles.statLabel}>Followers</Text>
          </TouchableOpacity>

          <View style={styles.statDivider} />

          <TouchableOpacity style={styles.statItem} activeOpacity={0.7}>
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
            <Text style={styles.website}>{profile.website}</Text>
          ) : null}
        </View>

        {/* ICON-ONLY PROFILE ACTIONS */}

        <View style={styles.profileButtons}>
          <TouchableOpacity
            style={styles.editButton}
            activeOpacity={0.85}
            onPress={() => router.push('/edit-profile')}
            accessibilityRole="button"
            accessibilityLabel="Edit profile"
          >
            <Ionicons
              name="pencil-outline"
              size={23}
              color="#FFFFFF"
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.shareButton}
            activeOpacity={0.85}
            onPress={shareProfile}
            accessibilityRole="button"
            accessibilityLabel="Share profile"
          >
            <Ionicons
              name="share-social-outline"
              size={23}
              color="#EC4899"
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.qrButton}
            activeOpacity={0.85}
            onPress={() => setShowQrCode(true)}
            accessibilityRole="button"
            accessibilityLabel="Show profile QR code"
          >
            <Ionicons
              name="qr-code-outline"
              size={23}
              color="#B58A35"
            />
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
                accessibilityRole="button"
                accessibilityState={{ selected: isActive }}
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

                {isActive && <View style={styles.activeLine} />}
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

      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.navButton}
          onPress={() => router.push('/home')}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel="Home"
        >
          <Ionicons name="home-outline" size={23} color="#777777" />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navButton}
          onPress={() => router.push('/explore')}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel="Discover"
        >
          <Ionicons name="compass-outline" size={23} color="#777777" />
          <Text style={styles.navText}>Discover</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.createButton}
          onPress={() => router.push('/create')}
          activeOpacity={0.85}
          accessibilityRole="button"
          accessibilityLabel="Create video"
        >
          <Ionicons name="add" size={29} color="#FFFFFF" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navButton}
          onPress={() => router.push('/notifications')}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel="Alerts"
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
          accessibilityRole="button"
          accessibilityLabel="Profile"
          accessibilityState={{ selected: true }}
        >
          <Ionicons name="person" size={23} color="#EC4899" />
          <Text style={styles.activeNavText}>Profile</Text>
        </TouchableOpacity>
      </View>

      {/* STORY VIEWER */}

      <Modal
        visible={showStory}
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setShowStory(false)}
      >
        <View style={styles.storyViewer}>
          <View style={styles.storyViewerHeader}>
            <View style={styles.storyViewerIdentity}>
              <View style={styles.storyViewerAvatar}>
                {profileImage ? (
                  <Image
                    source={{ uri: profileImage }}
                    style={styles.storyViewerAvatarImage}
                  />
                ) : (
                  <Ionicons
                    name="person"
                    size={18}
                    color="#FFFFFF"
                  />
                )}
              </View>

              <Text style={styles.storyViewerName}>
                {profile.displayName || 'Your Story'}
              </Text>
            </View>

            <TouchableOpacity
              onPress={() => setShowStory(false)}
              style={styles.storyCloseButton}
              accessibilityRole="button"
              accessibilityLabel="Close story"
            >
              <Ionicons name="close" size={28} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          {story && (
            story.type === 'video' ? (
              <StoryVideo uri={story.uri} />
            ) : (
              <Image
                source={{ uri: story.uri }}
                style={styles.storyMedia}
                resizeMode="contain"
              />
            )
          )}

          <Text style={styles.storyViewerCaption}>
            Your story · Saved on this device
          </Text>
        </View>
      </Modal>

      {/* PROFILE QR CODE */}

      <Modal
        visible={showQrCode}
        animationType="slide"
        transparent
        onRequestClose={() => setShowQrCode(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.qrModal}>
            <TouchableOpacity
              style={styles.modalClose}
              onPress={() => setShowQrCode(false)}
              accessibilityRole="button"
              accessibilityLabel="Close QR code"
            >
              <Ionicons name="close" size={24} color="#222222" />
            </TouchableOpacity>

            <Text style={styles.qrTitle}>Your VYNIX QR Code</Text>

            <Text style={styles.qrSubtitle}>
              Let people scan to open your profile link.
            </Text>

            <View style={styles.qrImageContainer}>
              <Image
                source={{ uri: qrCodeUrl }}
                style={styles.qrImage}
                resizeMode="contain"
              />
            </View>

            <Text style={styles.qrUsername}>
              {profile.username ? `@${profile.username}` : 'VYNIX Profile'}
            </Text>

            <TouchableOpacity
              style={styles.qrShareButton}
              onPress={shareProfile}
              activeOpacity={0.85}
            >
              <Ionicons
                name="share-social-outline"
                size={19}
                color="#FFFFFF"
              />
              <Text style={styles.qrShareText}>Share profile</Text>
            </TouchableOpacity>

            <Text style={styles.qrFootnote}>
              QR image requires an internet connection. The profile link
              uses your app's configured deep-link scheme.
            </Text>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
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
    height: 55,
    paddingHorizontal: 21,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  headerSpacer: {
    flex: 1,
  },

  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 19,
  },

  headerButton: {
    width: 36,
    height: 40,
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
    alignItems: 'center',
    justifyContent: 'center',
  },

  storyRingDefault: {
    backgroundColor: '#FCE7F3',
  },

  storyRingActive: {
    backgroundColor: '#2563EB',
    borderWidth: 3,
    borderColor: '#FACC15',
  },

  innerStoryRing: {
    width: 106,
    height: 106,
    borderRadius: 53,
    alignItems: 'center',
    justifyContent: 'center',
  },

  innerStoryRingDefault: {
    backgroundColor: '#EC4899',
  },

  innerStoryRingActive: {
    backgroundColor: '#FACC15',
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
    gap: 12,
    paddingHorizontal: 22,
    marginTop: 23,
    justifyContent: 'center',
  },

  editButton: {
    flex: 1,
    height: 46,
    backgroundColor: '#EC4899',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  shareButton: {
    flex: 1,
    height: 46,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EC4899',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  qrButton: {
    width: 54,
    height: 46,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5D5A5',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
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

  storyViewer: {
    flex: 1,
    backgroundColor: '#111111',
    justifyContent: 'center',
  },

  storyViewerHeader: {
    position: 'absolute',
    top: 55,
    left: 18,
    right: 18,
    zIndex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  storyViewerIdentity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  storyViewerAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#EC4899',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },

  storyViewerAvatarImage: {
    width: '100%',
    height: '100%',
  },

  storyViewerName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },

  storyCloseButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },

  storyMedia: {
    width: '100%',
    height: '78%',
  },

  storyViewerCaption: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontSize: 12,
    marginTop: 15,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 22,
  },

  qrModal: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 24,
    alignItems: 'center',
  },

  modalClose: {
    alignSelf: 'flex-end',
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },

  qrTitle: {
    color: '#161616',
    fontSize: 20,
    fontWeight: '800',
    marginTop: 5,
  },

  qrSubtitle: {
    color: '#777777',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 7,
  },

  qrImageContainer: {
    width: 230,
    height: 230,
    marginTop: 20,
    padding: 10,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 14,
  },

  qrImage: {
    width: '100%',
    height: '100%',
  },

  qrUsername: {
    color: '#161616',
    fontSize: 15,
    fontWeight: '700',
    marginTop: 13,
  },

  qrShareButton: {
    width: '100%',
    height: 46,
    backgroundColor: '#EC4899',
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    marginTop: 18,
  },

  qrShareText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },

  qrFootnote: {
    color: '#999999',
    fontSize: 10,
    textAlign: 'center',
    lineHeight: 16,
    marginTop: 13,
  },
});
