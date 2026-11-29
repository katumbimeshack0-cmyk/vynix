import React, { useState, useCallback } from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from 'expo-router';
import {
  View,
  Text,
   Image,
  Share,
  TouchableOpacity,
  Alert,
  StyleSheet,
  StatusBar,
  TextInput,
} from 'react-native';
import { Ionicons, FontAwesome } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { VideoView, useVideoPlayer } from 'expo-video';
import * as Clipboard from 'expo-clipboard';
import { File, Paths } from 'expo-file-system';
import * as MediaLibrary from 'expo-media-library/legacy';

export default function HomeScreen() {
  const router = useRouter();
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [profileUsername, setProfileUsername] = useState('');

useFocusEffect(
  useCallback(() => {
    let isActive = true;

    const loadProfileImage = async () => {
      try {
        const saved = await AsyncStorage.getItem(
          'vynix_user_profile_v1'
        );

        if (isActive) {
          const profile = saved ? JSON.parse(saved) : {};
          setProfileImage(profile.profileImage || null);
          setProfileUsername(profile.username || '');
        }
      } catch {
        console.log('Unable to load profile picture.');
      }
    };

    loadProfileImage();

    return () => {
      isActive = false;
    };
  }, [])
);
    const params = useLocalSearchParams();

  const publishedMediaUri =
    typeof params.uri === 'string' ? params.uri : '';

  const publishedMediaType =
    typeof params.type === 'string' ? params.type : '';

  const publishedCaption =
    typeof params.caption === 'string' ? params.caption : '';
  const publishedSoundTitle =
    typeof params.soundTitle === 'string' ? params.soundTitle : '';

  const publishedProductName =
    typeof params.productName === 'string' ? params.productName : '';

  const publishedProductPrice =
    typeof params.productPrice === 'string' ? params.productPrice : '';

  const publishedProductDetails =
    typeof params.productDetails === 'string'
      ? params.productDetails
      : '';
      const publishedProductId =
  typeof params.productId === 'string' ? params.productId : '';
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState('FOR YOU');
  const [searchVisible, setSearchVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeNav, setActiveNav] = useState('Home');
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [following, setFollowing] = useState(false);

useFocusEffect(
  useCallback(() => {
    let isActive = true;

    const loadFollowing = async () => {
      try {
        const saved = await AsyncStorage.getItem(
          'vynix_following_v1'
        );

        if (isActive) {
          const creatorIds: string[] = saved
            ? JSON.parse(saved)
            : [];

          setFollowing(creatorIds.includes('vynix_creator'));
        }
      } catch {
        console.log('Unable to load following list.');
      }
    };

    loadFollowing();

    return () => {
      isActive = false;
    };
  }, [])
);
  const [commentVisible, setCommentVisible] = useState(false);
  const [shareVisible, setShareVisible] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState<string[]>([]);

 const videoSource =
  publishedMediaType === 'video' && publishedMediaUri
    ? publishedMediaUri
    : 'https://www.w3schools.com/html/mov_bbb.mp4';

const player = useVideoPlayer(videoSource, (player) => {
  player.loop = true;
  player.play();
});

  return (
<View
  style={[
    styles.container,
    {
      paddingTop: insets.top,
      paddingBottom: insets.bottom,
    },
  ]}
>
      <StatusBar barStyle="light-content" />

      {/* TOP HEADER */}
      <View style={styles.header}>
        {searchVisible ? (
          <View style={{
            flex: 1,
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: '#252525',
            borderRadius: 22,
            height: 42,
            paddingHorizontal: 12,
          }}>
            <Ionicons name="search" size={20} color="#8E8E8E" />

            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search videos, creators, sounds..."
              placeholderTextColor="#8E8E8E"
              autoFocus
              style={{
                flex: 1,
                color: '#FFFFFF',
                fontSize: 14,
                marginLeft: 10,
              }}
            />

            <TouchableOpacity onPress={() => {
              setSearchQuery('');
              setSearchVisible(false);
            }}>
              <Ionicons name="close-circle" size={22} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <View style={styles.tabs}>
              {['FOR YOU', 'FOLLOWING', 'TRENDING'].map((tab) => (
                <TouchableOpacity
                  key={tab}
                  style={styles.tabButton}
                  onPress={() => setActiveTab(tab)}
                >
                  <Text style={[
                    styles.tabText,
                    activeTab === tab && styles.activeTab,
                  ]}>
                    {tab}
                  </Text>

                  {activeTab === tab && <View style={styles.indicator} />}
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity
              style={styles.searchButton}
              onPress={() => setSearchVisible(true)}
            >
              <Ionicons name="search" size={25} color="#FFFFFF" />
            </TouchableOpacity>
          </>
        )}
      </View>

      {/* VIDEO FEED */}
      <View style={styles.videoArea}>
        {searchVisible ? (
          <View style={{ flex: 1, padding: 20 }}>
            {searchQuery.trim() === '' ? (
              <Text style={{ color: '#8E8E8E', fontSize: 15 }}>
                Search for creators, videos and sounds.
              </Text>
            ) : (
              ['@vynix_creator', 'Welcome to VYNIX', 'Original sound - VYNIX']
                .filter(item =>
                  item.toLowerCase().includes(searchQuery.toLowerCase())
                )
                .map((item, index) => (
                  <TouchableOpacity
                    key={index}
                    onPress={() => {
                      setSearchVisible(false);
                      setSearchQuery('');
                      setActiveTab('FOR YOU');
                    }}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      paddingVertical: 16,
                      borderBottomWidth: 0.5,
                      borderBottomColor: '#333333',
                    }}
                  >
                    <Ionicons
                      name={index === 0 ? 'person-circle-outline' : 'search-outline'}
                      size={25}
                      color="#EC4899"
                    />

                    <Text style={{
                      color: '#FFFFFF',
                      fontSize: 15,
                      marginLeft: 12,
                    }}>
                      {item}
                    </Text>
                  </TouchableOpacity>
                ))
            )}

            {searchQuery.trim() !== '' &&
              !['@vynix_creator', 'Welcome to VYNIX', 'Original sound - VYNIX']
                .some(item => item.toLowerCase().includes(searchQuery.toLowerCase())) && (
                  <Text style={{
                    color: '#8E8E8E',
                    textAlign: 'center',
                    marginTop: 35,
                    fontSize: 14,
                  }}>
                    No results found.
                  </Text>
                )}
          </View>
        ) : activeTab === 'FOLLOWING' && !following ? (
          <View style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            paddingHorizontal: 35,
          }}>
            <Ionicons name="people-outline" size={65} color="#555555" />

            <Text style={{
              color: '#FFFFFF',
              fontSize: 20,
              fontWeight: 'bold',
              marginTop: 18,
            }}>
              Your Following feed
            </Text>

            <Text style={{
              color: '#8E8E8E',
              textAlign: 'center',
              marginTop: 10,
              fontSize: 14,
              lineHeight: 21,
            }}>
              Follow creators to see their videos here.
            </Text>

            <TouchableOpacity
              onPress={() => setActiveTab('FOR YOU')}
              style={{
                backgroundColor: '#EC4899',
                paddingHorizontal: 25,
                paddingVertical: 12,
                borderRadius: 22,
                marginTop: 22,
              }}
            >
              <Text style={{ color: '#FFFFFF', fontWeight: 'bold' }}>
                Explore videos
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
           {publishedMediaType === 'image' && publishedMediaUri ? (
  <Image
    source={{ uri: publishedMediaUri }}
    style={styles.videoPlayer}
    resizeMode="cover"
  />
) : (
  <VideoView
    player={player}
    style={styles.videoPlayer}
    contentFit="cover"
    nativeControls={false}
  />
)}

            {/* VIDEO INFORMATION */}
            <View style={styles.videoInfo}>
              <Text style={styles.username}>
  {publishedMediaUri
    ? profileUsername
      ? `@${profileUsername.replace(/^@/, '')}`
      : '@your_username'
    : '@vynix_creator'}
</Text>

             <Text style={styles.caption}>
  {publishedCaption || 'Welcome to VYNIX - Redefining the Digital World.'}
</Text>

              <Text style={styles.sound}>
                {publishedSoundTitle || 'Original sound - VYNIX'}
              </Text>
            </View>
            {publishedProductName !== '' && publishedProductPrice !== '' && (
  <TouchableOpacity
    style={{
      marginTop: 12,
      backgroundColor: 'rgba(255,255,255,0.95)',
      paddingHorizontal: 14,
      paddingVertical: 10,
      borderRadius: 10,
      alignSelf: 'flex-start',
      flexDirection: 'row',
      alignItems: 'center',
      maxWidth: 230,
    }}
    activeOpacity={0.85}
    onPress={() =>
      router.push({
        pathname: '/product-details',
        params: {
          name: publishedProductName,
          price: publishedProductPrice,
          details: publishedProductDetails,
          productId: publishedProductId,
        },
      })
    }
  >
    <Ionicons name="pricetag" size={18} color="#EC4899" />

    <View style={{ marginLeft: 9, flex: 1 }}>
      <Text
        numberOfLines={1}
        style={{
          color: '#111111',
          fontSize: 13,
          fontWeight: '700',
        }}
      >
        {publishedProductName}
      </Text>

      <Text
        style={{
          color: '#EC4899',
          fontSize: 12,
          fontWeight: '800',
          marginTop: 3,
        }}
      >
        KSh {Number(publishedProductPrice).toLocaleString('en-KE')}
      </Text>
    </View>

    <Ionicons name="chevron-forward" size={17} color="#777777" />
  </TouchableOpacity>
)}

            {/* RIGHT-SIDE VIDEO ACTIONS */}
            <View style={styles.actions}>
              {/* CREATOR PROFILE + FOLLOW BUTTON */}
              <View style={styles.creatorActionItem}>
                <TouchableOpacity
                  style={styles.creatorAvatar}
                  onPress={() =>
  router.push(
    publishedMediaUri ? '/profile' : '/creator-profile'
  )
}
                  activeOpacity={0.8}
                >
                  {publishedMediaUri && profileImage ? (
  <Image
    source={{ uri: profileImage }}
    style={styles.creatorAvatarImage}
  />
) : (
  <Ionicons name="person" size={32} color="#FFFFFF" />
)}
                </TouchableOpacity>

                {!publishedMediaUri && (
                  <TouchableOpacity
                    style={[
                      styles.followBadge,
                    following && styles.followingBadge,
                  ]}
                  onPress={async () => {
  try {
    const saved = await AsyncStorage.getItem(
      'vynix_following_v1'
    );

    const creatorIds: string[] = saved
      ? JSON.parse(saved)
      : [];

    const alreadyFollowing =
      creatorIds.includes('vynix_creator');

    const updatedIds = alreadyFollowing
      ? creatorIds.filter(id => id !== 'vynix_creator')
      : [...creatorIds, 'vynix_creator'];

    await AsyncStorage.setItem(
      'vynix_following_v1',
      JSON.stringify(updatedIds)
    );

    setFollowing(updatedIds.includes('vynix_creator'));
  } catch {
    Alert.alert(
      'Unable to update',
      'Please try following this creator again.'
    );
  }
}}
                  activeOpacity={0.8}
                >
                  <Ionicons
                    name={following ? 'checkmark' : 'add'}
                    size={17}
                    color="#FFFFFF"
                  />
                            </TouchableOpacity>
                )}
              </View>

              <TouchableOpacity
                style={styles.actionItem}
                onPress={() => setLiked(!liked)}
                activeOpacity={0.8}
              >
                <View style={styles.actionIconWrap}>
                  <Ionicons
                    name={liked ? 'heart' : 'heart-outline'}
                    size={34}
                    color={liked ? '#22C55E' : '#FFFFFF'}
                  />
                </View>
                <Text style={styles.actionCount}>1.2K</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionItem}
                onPress={() => setCommentVisible(true)}
                activeOpacity={0.8}
              >
                <View style={styles.actionIconWrap}>
                  <Ionicons
                    name="chatbubble-ellipses"
                    size={31}
                    color="#FFFFFF"
                  />
                </View>
                <Text style={styles.actionCount}>
                  {comments.length || '328'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionItem}
                onPress={() => setSaved(!saved)}
                activeOpacity={0.8}
              >
                <View style={styles.actionIconWrap}>
                  <Ionicons
                    name={saved ? 'bookmark' : 'bookmark-outline'}
                    size={31}
                    color={saved ? '#EC4899' : '#FFFFFF'}
                  />
                </View>
                <Text style={styles.actionCount}>
                  {saved ? 'Saved' : '856'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.actionItem}
                onPress={() => setShareVisible(true)}
                activeOpacity={0.8}
              >
                <View style={styles.actionIconWrap}>
           <Ionicons name="arrow-redo" size={34} color="#FFFFFF" />
                </View>
                <Text style={styles.actionCount}>Share</Text>
              </TouchableOpacity>
            </View>

            {activeTab === 'TRENDING' && (
              <View style={{
                position: 'absolute',
                top: 20,
                left: 15,
                backgroundColor: 'rgba(236,72,153,0.9)',
                paddingHorizontal: 12,
                paddingVertical: 7,
                borderRadius: 15,
              }}>
                <Text style={{
                  color: '#FFFFFF',
                  fontSize: 11,
                  fontWeight: 'bold',
                }}>
                  ðŸ”¥ TRENDING
                </Text>
              </View>
            )}
          </>
        )}
      </View>

            {/* COMMENTS PANEL */}
      {commentVisible && (
        <View
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: '65%',
            maxHeight: 560,
            backgroundColor: '#FFFFFF',
            borderTopLeftRadius: 22,
            borderTopRightRadius: 22,
            paddingHorizontal: 20,
            paddingTop: 16,
            paddingBottom: Math.max(insets.bottom, 12) + 12,
            zIndex: 20,
            elevation: 20,
          }}
        >
          <TouchableOpacity
            onPress={() => setCommentVisible(false)}
            style={{ alignSelf: 'flex-end', padding: 4 }}
          >
            <Ionicons name="close" size={27} color="#222222" />
          </TouchableOpacity>

          <Text
            style={{
              color: '#161616',
              fontSize: 20,
              fontWeight: 'bold',
              marginBottom: 15,
            }}
          >
            Comments ({comments.length})
          </Text>

          <View style={{ flex: 1, marginTop: 5 }}>
            {comments.map((comment, index) => (
              <Text
                key={index}
                style={{
                  color: '#333333',
                  fontSize: 14,
                  marginBottom: 12,
                }}
              >
                @vynix_user {comment}
              </Text>
            ))}
          </View>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginTop: 12,
              paddingTop: 12,
              borderTopWidth: 1,
              borderTopColor: '#EEEEEE',
            }}
          >
            <TextInput
              value={commentText}
              onChangeText={setCommentText}
              placeholder="Add a comment..."
              placeholderTextColor="#999999"
              style={{
                flex: 1,
                backgroundColor: '#F3F3F3',
                color: '#161616',
                borderRadius: 25,
                paddingHorizontal: 16,
                height: 46,
              }}
            />

            <TouchableOpacity
              onPress={() => {
                if (commentText.trim()) {
                  setComments([...comments, commentText.trim()]);
                  setCommentText('');
                }
              }}
              style={{ marginLeft: 12 }}
            >
              <Ionicons name="send" size={25} color="#EC4899" />
            </TouchableOpacity>
          </View>
        </View>
      )}


      {/* VYNIX SHARE MENU */}
      {shareVisible && (
        <View style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.45)',
          justifyContent: 'flex-end',
          zIndex: 20,
        }}>
          <TouchableOpacity
            style={{ flex: 1 }}
            onPress={() => setShareVisible(false)}
          />

        <View
           
            style={{
              backgroundColor: '#FFFFFF',
              borderTopLeftRadius: 22,
              borderTopRightRadius: 22,
              paddingHorizontal: 20,
              paddingTop: 16,
              paddingBottom: Math.max(insets.bottom, 12) + 12,
              maxHeight: '85%',
              width: '100%',
              elevation: 20,
            }}
          >
            <View style={{
              width: 42,
              height: 4,
              backgroundColor: '#D1D1D1',
              borderRadius: 5,
              alignSelf: 'center',
              marginBottom: 20,
            }} />

            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 18,
            }}>
              <Text style={{
              color: '#161616',
fontSize: 20,
fontWeight: 'bold',
              }}>
                Share
              </Text>

              <TouchableOpacity onPress={() => setShareVisible(false)}>
                <Ionicons name="close" size={27} color="#222222" />
              </TouchableOpacity>
            </View>

            <View style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              rowGap: 18,
            }}>
              {[
                { title: 'WhatsApp', icon: 'logo-whatsapp', color: '#25D366' },
                { title: 'Copy link', icon: 'link-outline', color: '#FFFFFF' },
                { title: 'Download', icon: 'download-outline', color: '#FFFFFF' },
                { title: 'Delete', icon: 'trash-outline', color: '#FF4D4D' },
                { title: 'Re-edit', icon: 'create-outline', color: '#FFFFFF' },
              ].map((item) => (
                <TouchableOpacity
                  key={item.title}
                  onPress={async () => {
                    const videoLink =
                      'https://www.w3schools.com/html/mov_bbb.mp4';

                    try {
                      if (item.title === 'Copy link') {
                        await Clipboard.setStringAsync(videoLink);
                        setShareVisible(false);
                        Alert.alert(
                          'VYNIX',
                          'Video link copied successfully!'
                        );
                      } else if (item.title === 'WhatsApp') {
                        await Share.share({
                          message: `Check out this video on VYNIX! ðŸŒ ${videoLink}`,
                        });
                        setShareVisible(false);
                      } else if (item.title === 'Delete') {
                        setShareVisible(false);
                        Alert.alert(
                          'Delete video',
                          'Deletion will be connected when user-owned videos are implemented.'
                        );
                      } else if (item.title === 'Download') {
                        setShareVisible(false);
                        Alert.alert('VYNIX', 'Downloading your video...');

                        const permission =
                          await MediaLibrary.requestPermissionsAsync(
                            true,
                            ['video']
                          );

                        if (!permission.granted) {
                          Alert.alert(
                            'Permission required',
                            'Please allow VYNIX to save videos to your gallery.'
                          );
                          return;
                        }

                        const destination = new File(
                          Paths.cache,
                          'vynix-video.mp4'
                        );

                        const downloadTask = File.createDownloadTask(
                          videoLink,
                          destination
                        );

                        const downloadedFile =
                          await downloadTask.downloadAsync();

                        if (!downloadedFile) {
                          throw new Error(
                            'Video download was not completed.'
                          );
                        }

                        await MediaLibrary.saveToLibraryAsync(
                          downloadedFile.uri
                        );

                        Alert.alert(
                          'VYNIX',
                          'Video successfully saved to your gallery! â¤ï¸'
                        );
                      } else if (item.title === 'Re-edit') {
                        setShareVisible(false);
                        Alert.alert(
                          'Re-edit',
                          'Create Studio integration comes next.'
                        );
                      }
                    } catch (error) {
                      Alert.alert(
                        'VYNIX Download Error',
                        String(error)
                      );
                    }
                  }}
                  style={{
                    width: '19%',
                    alignItems: 'center',
                    justifyContent: 'flex-start',
                    minHeight: 82,
                  }}
                >
                  <View style={{
                    width: 54,
                    height: 54,
                    borderRadius: 27,
                    backgroundColor: '#F3F3F3',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 7,
                  }}>
                    <Ionicons
                      name={item.icon as any}
                      size={25}
                     color={
  item.title === 'Delete'
    ? '#EF4444'
    : item.title === 'WhatsApp'
      ? '#25D366'
      : '#222222'
}
                    />
                  </View>

                  <Text style={{
                   color: '#222222',
fontSize: 11,
fontWeight: '500',
textAlign: 'center',
                  }}>
                    {item.title}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      )}

      {/* BOTTOM NAVIGATION */}
      <View style={styles.bottomNav}>
        {[
          { name: 'Home', icon: 'home' },
          { name: 'Discover', icon: 'compass-outline' },
          { name: 'Create', icon: 'add-circle' },
          { name: 'Alerts', icon: 'notifications-outline' },
          { name: 'Profile', icon: 'person-outline' },
        ].map((item) => (
          <TouchableOpacity
            key={item.name}
            style={styles.navItem}
            onPress={() => {
              if (item.name === 'Alerts') {
                router.push('/notifications');
              } else if (item.name === 'Discover') {
                router.push('/explore');
              } else if (item.name === 'Create') {
                router.push('/create');
              } else if (item.name === 'Profile') {
                router.push('/profile');
              } else {
                setActiveNav(item.name);
              }
            }}
          >
            <Ionicons
              name={item.icon as any}
              size={item.name === 'Create' ? 35 : 27}
              color={
                activeNav === item.name
                  ? '#FFFFFF'
                  : '#8E8E8E'
              }
            />

            <Text style={[
              styles.navText,
              activeNav === item.name && styles.activeNavText,
            ]}>
              {item.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    backgroundColor: '#000000',
  },
  tabs: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
  },
  tabButton: {
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  tabText: {
    color: '#8E8E8E',
    fontSize: 13,
    fontWeight: '600',
  },
  activeTab: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  indicator: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: 3,
    backgroundColor: '#EC4899',
    borderRadius: 5,
  },
  searchButton: {
    width: 40,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  videoArea: {
    flex: 1,
    backgroundColor: '#111111',
    justifyContent: 'center',
  },
  videoPlayer: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  videoPlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#111111',
  },
  videoText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 12,
  },
  comingSoon: {
    color: '#8E8E8E',
    marginTop: 6,
    fontSize: 13,
  },
  videoInfo: {
    position: 'absolute',
    left: 15,
    bottom: 25,
    right: 85,
  },
  username: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  caption: {
    color: '#FFFFFF',
    fontSize: 13,
    marginBottom: 10,
  },
  sound: {
    color: '#FFFFFF',
    fontSize: 12,
  },
  actions: {
    position: 'absolute',
    right: 10,
    bottom: 112,
    alignItems: 'center',
    gap: 16,
    zIndex: 6,
  },
  actionItem: {
    width: 52,
    minHeight: 59,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  actionIconWrap: {
    width: 48,
    height: 43,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionCount: {
    color: '#FFFFFF',
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '600',
    marginTop: 1,
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.65)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  plusBadge: {
    position: 'absolute',
    bottom: -2,
    backgroundColor: '#EC4899',
    borderRadius: 10,
    width: 17,
    height: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomNav: {
    height: 75,
    backgroundColor: '#000000',
    borderTopWidth: 0.5,
    borderTopColor: '#292929',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingBottom: 5,
  },
  creatorActions: {
    position: 'absolute',
    right: 12,
    bottom: 405,
    width: 48,
    alignItems: 'center',
    zIndex: 5,
  },
    creatorActionItem: {
    width: 52,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  creatorAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#303030',
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  creatorAvatarImage: {
  width: '100%',
  height: '100%',
  borderRadius: 24,
},
  followBadge: {
    position: 'absolute',
    bottom: -9,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#EC4899',
    alignItems: 'center',
    justifyContent: 'center',
  },
  followingBadge: {
    backgroundColor: '#555555',
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  navText: {
    color: '#8E8E8E',
    fontSize: 10,
  },
  activeNavText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});

