 import React, { useState } from 'react';
 import AsyncStorage from '@react-native-async-storage/async-storage';
 import { Directory, File, Paths } from 'expo-file-system';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Image,
  Switch,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Share,
  Modal,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { VideoView, useVideoPlayer } from 'expo-video';
import { Ionicons } from '@expo/vector-icons';

const FILTER_PREVIEW_GRADES: Record<string, { color: string; opacity: number }> = {
  Original: { color: 'transparent', opacity: 0 },
  'Golden Hour': { color: '#F59E0B', opacity: 0.18 },
  Cinematic: { color: '#1E293B', opacity: 0.28 },
  Dreamy: { color: '#F9A8D4', opacity: 0.18 },
  Retro: { color: '#F97316', opacity: 0.16 },
  Noir: { color: '#0F172A', opacity: 0.42 },
  'Soft Glow': { color: '#FDE68A', opacity: 0.16 },
  Radiance: { color: '#FB7185', opacity: 0.12 },
  Natural: { color: '#86EFAC', opacity: 0.1 },
  'Fresh Face': { color: '#BAE6FD', opacity: 0.14 },
  'Warm Glow': { color: '#FB923C', opacity: 0.16 },
  Portrait: { color: '#FBCFE8', opacity: 0.14 },
  Studio: { color: '#A5B4FC', opacity: 0.12 },
  'Soft Focus': { color: '#E9D5FF', opacity: 0.14 },
  Classic: { color: '#E2E8F0', opacity: 0.1 },
  Pastel: { color: '#C4B5FD', opacity: 0.18 },
  Clean: { color: '#FFFFFF', opacity: 0.08 },
  'Vintage Film': { color: '#A16207', opacity: 0.2 },
  Moody: { color: '#4338CA', opacity: 0.18 },
  'Old Film': { color: '#B45309', opacity: 0.24 },
  Sepia: { color: '#92400E', opacity: 0.2 },
};

export default function PreviewScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams();

  const mediaUri = typeof params.uri === 'string' ? params.uri : '';
  const mediaType = typeof params.type === 'string' ? params.type : '';
  const filterName =
    typeof params.filterName === 'string' ? params.filterName : 'Original';
  const soundTitle =
    typeof params.soundTitle === 'string' ? params.soundTitle : '';
  const filterPreviewGrade =
    FILTER_PREVIEW_GRADES[filterName] ?? FILTER_PREVIEW_GRADES.Original;
  // PRODUCT TAG DETAILS
  const [productName, setProductName] = useState(
    typeof params.productName === 'string' ? params.productName : ''
  );
  const [productPrice, setProductPrice] = useState(
    typeof params.productPrice === 'string' ? params.productPrice : ''
  );
  const [productDetails, setProductDetails] = useState(
    typeof params.productDetails === 'string' ? params.productDetails : ''
  );
  const [productId, setProductId] = useState(
    typeof params.productId === 'string' ? params.productId : ''
  );
  const [showProductModal, setShowProductModal] = useState(false);

  const hasProductTag = Boolean(productName && productPrice);

const draftId =
  typeof params.draftId === 'string' ? params.draftId : '';
  const saveMediaPermanently = async (uri: string, id: string) => {
  const draftDirectory = new Directory(Paths.document, 'vynix-drafts');

  if (!draftDirectory.exists) {
    draftDirectory.create({ idempotent: true, intermediates: true });
  }

  const sourceFile = new File(uri);

  const cleanUri = uri.split('?')[0];
  const extension = cleanUri.includes('.')
    ? cleanUri.split('.').pop()?.toLowerCase()
    : undefined;

  const safeExtension =
    extension && /^[a-z0-9]{2,5}$/.test(extension)
      ? extension
      : mediaType === 'video'
        ? 'mp4'
        : 'jpg';

  const destinationFile = new File(
    draftDirectory,
    `${id}.${safeExtension}`
  );

  if (sourceFile.uri !== destinationFile.uri) {
    await sourceFile.copy(destinationFile, { overwrite: true });
  }

  return destinationFile.uri;
};

const [caption, setCaption] = useState(
  typeof params.caption === 'string' ? params.caption : ''
);
  const [commentAudience, setCommentAudience] = useState('Everyone');
  const [allowComments, setAllowComments] = useState(true);
  const [allowDuet, setAllowDuet] = useState(true);
  const [allowDownload, setAllowDownload] = useState(false);
  const [showMoreOptions, setShowMoreOptions] = useState(false);

  const player = useVideoPlayer(
    mediaUri && mediaType === 'video' ? mediaUri : null,
    player => {
      player.loop = true;
    }
  );
const saveDraft = async () => {
  if (!mediaUri) {
    Alert.alert('No media', 'Please select a photo or video first.');
    return;
  }

  try {
    const storageKey = 'vynix_saved_drafts';

    const existingDrafts = JSON.parse(
      (await AsyncStorage.getItem(storageKey)) || '[]'
    );

    const existingDraft = existingDrafts.find(
      (item: any) => item.id === draftId
    );
const savedDraftId = draftId || Date.now().toString();

const permanentMediaUri = await saveMediaPermanently(
  mediaUri,
  savedDraftId
);
    const newDraft = {
      id: savedDraftId,
uri: permanentMediaUri,
      type: mediaType,
      caption,
      filterName,
      soundTitle,
      productName,
      productPrice,
      productDetails,
      productId,
      createdAt: existingDraft?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const updatedDrafts = draftId
      ? existingDraft
        ? existingDrafts.map((item: any) =>
            item.id === draftId ? newDraft : item
          )
        : [newDraft, ...existingDrafts]
      : [newDraft, ...existingDrafts];

    await AsyncStorage.setItem(
      storageKey,
      JSON.stringify(updatedDrafts)
    );

    router.push('/drafts');
  } catch {
    Alert.alert(
      'Unable to save draft',
      'Your creation could not be saved. Please try again.'
    );
  }
};
 const publishPost = () => {
  if (!mediaUri) {
    Alert.alert('No media', 'Please select a photo or video first.');
    return;
  }

  router.replace({
    pathname: './home',
    params: {
      uri: mediaUri,
      type: mediaType,
      caption,
      filterName,
      soundTitle,
      productName,
      productPrice,
      productDetails,
            productId,
    },
  });
};

  const sharePost = async () => {
    try {
      await Share.share({
        message: caption || 'Check out my new creation on VYNIX!',
      });
    } catch {
      Alert.alert('Sharing unavailable', 'Please try again.');
    }
  };

  const insertText = (value: string) => {
    setCaption(previous => {
      const separator = previous.length > 0 && !previous.endsWith(' ')
        ? ' '
        : '';
      return `${previous}${separator}${value}`;
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={25} color="#111111" />
        </TouchableOpacity>

        <Text style={styles.title}>Prepare post</Text>

        <View style={styles.headerSpacer} />
      </View>

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* MEDIA AND CAPTION */}
          <View style={styles.createRow}>
            <View style={styles.mediaContainer}>
              {mediaType === 'video' ? (
                <VideoView
                  player={player}
                  style={styles.media}
                  nativeControls={false}
                  contentFit="cover"
                />
              ) : mediaType === 'image' ? (
                <Image
                  source={{ uri: mediaUri }}
                  style={styles.media}
                  resizeMode="cover"
                />
              ) : (
                <View style={styles.emptyMedia}>
                  <Ionicons
                    name="image-outline"
                    size={30}
                    color="#999999"
                  />
                  <Text style={styles.emptyText}>No media</Text>
                </View>
              )}

              {filterName !== 'Original' && (
                <View
                  pointerEvents="none"
                  style={[
                    styles.filterPreviewOverlay,
                    {
                      backgroundColor: filterPreviewGrade.color,
                      opacity: filterPreviewGrade.opacity,
                    },
                  ]}
                />
              )}

              {mediaType === 'video' && (
                <View style={styles.videoIndicator}>
                  <Ionicons
                    name="play"
                    size={13}
                    color="#FFFFFF"
                  />
                </View>
              )}
            </View>

            <View style={styles.captionContainer}>
              <TextInput
                style={styles.captionInput}
                placeholder="Write a caption..."
                placeholderTextColor="#999999"
                value={caption}
                onChangeText={setCaption}
                multiline
                maxLength={2200}
                textAlignVertical="top"
              />

              <Text style={styles.counter}>
                {caption.length}/2200
              </Text>
            </View>
                   </View>

          <View style={styles.editSummary}>
            <View style={styles.editChip}>
              <Ionicons name="color-filter-outline" size={16} color="#EC4899" />
              <Text style={styles.editChipText}>{filterName}</Text>
            </View>
            {soundTitle ? (
              <View style={styles.editChip}>
                <Ionicons name="musical-notes-outline" size={16} color="#EC4899" />
                <Text style={styles.editChipText}>{soundTitle}</Text>
              </View>
            ) : null}
          </View>

                   {/* TAGGED PRODUCT */}
          {hasProductTag && (
            <TouchableOpacity
              style={styles.productCard}
              activeOpacity={0.75}
              onPress={() => {
                router.push({
                  pathname: '/product-details',
                  params: {
                    name: productName,
                    price: String(productPrice),
                    details: productDetails || '',
                    productId,
                  },
                });
              }}
            >
              <View style={styles.productIcon}>
                <Ionicons
                  name="pricetag-outline"
                  size={22}
                  color="#EC4899"
                />
              </View>

              <View style={styles.productInfo}>
                <Text style={styles.productLabel}>TAGGED PRODUCT</Text>
                <Text style={styles.productName}>{productName}</Text>
                <Text style={styles.productPrice}>
                  KSh {Number(productPrice).toLocaleString('en-KE')}
                </Text>

                {productDetails ? (
                  <Text style={styles.productDetails}>
                    {productDetails}
                  </Text>
                ) : null}

                <Text style={{ color: '#EC4899', fontSize: 12, fontWeight: '700', marginTop: 10 }}>
                  View product details â†’
                </Text>
              </View>
            </TouchableOpacity>
          )}

          {/* MENTION AND HASHTAGS */}

          {/* SHARE TO */}
          <View style={styles.section}>
            <TouchableOpacity
              style={styles.sectionRow}
              onPress={sharePost}
              activeOpacity={0.7}
            >
              <View>
                <Text style={styles.sectionTitle}>Share to</Text>
                <Text style={styles.sectionSubtitle}>
                  Share your creation outside VYNIX
                </Text>
              </View>

              <Ionicons
                name="share-social-outline"
                size={23}
                color="#333333"
              />
            </TouchableOpacity>
          </View>

          {/* MORE OPTIONS */}
          <View style={styles.section}>
            <TouchableOpacity
              style={styles.sectionRow}
              onPress={() => setShowMoreOptions(!showMoreOptions)}
              activeOpacity={0.7}
            >
              <View>
                <Text style={styles.sectionTitle}>More options</Text>
                <Text style={styles.sectionSubtitle}>
                  Manage your post preferences
                </Text>
              </View>

              <Ionicons
                name={showMoreOptions ? 'chevron-up' : 'chevron-down'}
                size={22}
                color="#555555"
              />
            </TouchableOpacity>

            {showMoreOptions && (
              <View style={styles.optionsContent}>
                <View style={styles.settingRow}>
                  <View style={styles.settingDescription}>
                    <Text style={styles.settingTitle}>
                      Allow comments
                    </Text>
                    <Text style={styles.settingSubtitle}>
                      Let people comment on your post
                    </Text>
                  </View>

                  <Switch
                    value={allowComments}
                    onValueChange={setAllowComments}
                    trackColor={{
                      false: '#D1D1D6',
                      true: '#EC4899',
                    }}
                    thumbColor="#FFFFFF"
                  />
                </View>

                <View style={styles.settingRow}>
                  <View style={styles.settingDescription}>
                    <Text style={styles.settingTitle}>
                      Allow Duet and Re-edit
                    </Text>
                    <Text style={styles.settingSubtitle}>
                      Let others create with your content
                    </Text>
                  </View>

                  <Switch
                    value={allowDuet}
                    onValueChange={setAllowDuet}
                    trackColor={{
                      false: '#D1D1D6',
                      true: '#EC4899',
                    }}
                    thumbColor="#FFFFFF"
                  />
                </View>

                <View style={styles.settingRow}>
                  <View style={styles.settingDescription}>
                    <Text style={styles.settingTitle}>
                      Allow downloads
                    </Text>
                    <Text style={styles.settingSubtitle}>
                      Let viewers download your video
                    </Text>
                  </View>

                  <Switch
                    value={allowDownload}
                    onValueChange={setAllowDownload}
                    trackColor={{
                      false: '#D1D1D6',
                      true: '#EC4899',
                    }}
                    thumbColor="#FFFFFF"
                  />
                </View>

                <TouchableOpacity
                  style={styles.settingRow}
                  activeOpacity={0.7}
                  onPress={() => setShowProductModal(true)}
                >
                  <View style={styles.settingDescription}>
                    <Text style={styles.settingTitle}>Tag Product</Text>
                    <Text style={styles.settingSubtitle}>
                      {hasProductTag ? 'Edit your tagged product' : 'Add a product to your video'}
                    </Text>
                  </View>
                  <Ionicons name="pricetag-outline" size={22} color="#EC4899" />
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* COMMENT AUDIENCE */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              Who can comment on this post?
            </Text>

            <View style={styles.commentOptions}>
              {['Everyone', 'Followers', 'No one'].map(option => (
                <TouchableOpacity
                  key={option}
                  style={[
                    styles.commentOption,
                    commentAudience === option &&
                      styles.selectedCommentOption,
                  ]}
                  onPress={() => setCommentAudience(option)}
                >
                  <Text
                    style={[
                      styles.commentOptionText,
                      commentAudience === option &&
                        styles.selectedCommentText,
                    ]}
                  >
                    {option}
                  </Text>

                  {commentAudience === option && (
                    <Ionicons
                      name="checkmark-circle"
                      size={16}
                      color="#EC4899"
                    />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.bottomSpace} />
        </ScrollView>

        <Modal
          visible={showProductModal}
          transparent
          animationType="slide"
          onRequestClose={() => setShowProductModal(false)}
        >
          <KeyboardAvoidingView
            style={{
              flex: 1,
              justifyContent: 'center',
              backgroundColor: 'rgba(0,0,0,0.45)',
              padding: 20,
            }}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          >
            <View style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 20,
              padding: 22,
            }}>
              <Text style={{
                fontSize: 21,
                fontWeight: '700',
                color: '#111111',
                marginBottom: 6,
              }}>
                Tag a Product
              </Text>

              <Text style={{
                fontSize: 13,
                color: '#777777',
                marginBottom: 20,
              }}>
                Add product information to your post.
              </Text>

              <TextInput
                value={productName}
                onChangeText={setProductName}
                placeholder="Product name"
                placeholderTextColor="#999999"
                style={{
                  borderWidth: 1,
                  borderColor: '#E5E5E5',
                  borderRadius: 10,
                  padding: 13,
                  color: '#111111',
                  marginBottom: 12,
                }}
              />

              <TextInput
                value={productPrice}
                onChangeText={setProductPrice}
                placeholder="Selling price (KSh)"
                placeholderTextColor="#999999"
                keyboardType="decimal-pad"
                style={{
                  borderWidth: 1,
                  borderColor: '#E5E5E5',
                  borderRadius: 10,
                  padding: 13,
                  color: '#111111',
                  marginBottom: 12,
                }}
              />

              <TextInput
                value={productDetails}
                onChangeText={setProductDetails}
                placeholder="Product details (optional)"
                placeholderTextColor="#999999"
                multiline
                style={{
                  borderWidth: 1,
                  borderColor: '#E5E5E5',
                  borderRadius: 10,
                  padding: 13,
                  color: '#111111',
                  minHeight: 75,
                  textAlignVertical: 'top',
                }}
              />

              <TouchableOpacity
                onPress={() => {
                  const cleanName = productName.trim();
                  const cleanPrice = productPrice.trim();

                  if (
                    !cleanName ||
                    !cleanPrice ||
                    !Number.isFinite(Number(cleanPrice)) ||
                    Number(cleanPrice) <= 0
                  ) {
                    Alert.alert(
                      'Check product details',
                      'Enter a product name and a valid price greater than zero.'
                    );
                    return;
                  }

                  setProductName(cleanName);
                  setProductPrice(cleanPrice);
                  setProductId(productId || `vynix_${Date.now()}`);
                  setShowProductModal(false);
                }}
                style={{
                  backgroundColor: '#EC4899',
                  borderRadius: 12,
                  padding: 15,
                  alignItems: 'center',
                  marginTop: 18,
                }}
              >
                <Text style={{
                  color: '#FFFFFF',
                  fontWeight: '700',
                  fontSize: 16,
                }}>
                  Save Product Tag
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setShowProductModal(false)}
                style={{ padding: 13, alignItems: 'center', marginTop: 4 }}
              >
                <Text style={{ color: '#555555', fontWeight: '600' }}>
                  Cancel
                </Text>
              </TouchableOpacity>
            </View>
          </KeyboardAvoidingView>
        </Modal>

        {/* FIXED PUBLISHING BAR */}
        <View
  style={[
    styles.footer,
    { paddingBottom: 12 + insets.bottom },
  ]}
>
          <TouchableOpacity
            style={styles.draftsButton}
            onPress={saveDraft}
            activeOpacity={0.8}
          >
            <Ionicons
              name="folder-open-outline"
              size={20}
              color="#222222"
            />
            <Text style={styles.draftsText}>Drafts</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.postButton}
            onPress={publishPost}
            activeOpacity={0.85}
          >
            <Text style={styles.postButtonText}>Post</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
    productCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },
  productIcon: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: '#FFF0F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  productInfo: {
    flex: 1,
  },
  productLabel: {
    color: '#EC4899',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 5,
  },
  productName: {
    color: '#111111',
    fontSize: 15,
    fontWeight: '700',
  },
  productPrice: {
    color: '#111111',
    fontSize: 14,
    fontWeight: '800',
    marginTop: 5,
  },
  productDetails: {
    color: '#777777',
    fontSize: 12,
    lineHeight: 18,
    marginTop: 6,
  },
  header: {
    height: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    borderBottomWidth: 0.5,
    borderBottomColor: '#EEEEEE',
  },
  backButton: {
    width: 40,
    justifyContent: 'center',
  },
  title: {
    color: '#111111',
    fontSize: 18,
    fontWeight: '700',
  },
  headerSpacer: {
    width: 40,
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 22,
    paddingBottom: 20,
  },
  createRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
  },
  mediaContainer: {
    width: 112,
    height: 150,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#F1F1F1',
  },
  media: {
    width: '100%',
    height: '100%',
  },
  filterPreviewOverlay: {
    ...StyleSheet.absoluteFill,
  },
  emptyMedia: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: '#888888',
    fontSize: 11,
    marginTop: 5,
  },
  videoIndicator: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    width: 25,
    height: 25,
    borderRadius: 13,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captionContainer: {
    flex: 1,
    minHeight: 150,
    justifyContent: 'space-between',
  },
  captionInput: {
    flex: 1,
    color: '#111111',
    fontSize: 15,
    lineHeight: 22,
    padding: 0,
  },
  counter: {
    color: '#999999',
    fontSize: 11,
    textAlign: 'right',
    marginBottom: 5,
  },
  editSummary: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 14,
  },
  editChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FFF0F6',
    borderRadius: 16,
    paddingHorizontal: 11,
    paddingVertical: 7,
  },
  editChipText: {
    color: '#9D174D',
    fontSize: 12,
    fontWeight: '700',
  },
  quickActions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
    paddingVertical: 14,
    borderBottomWidth: 0.7,
    borderBottomColor: '#EEEEEE',
  },
  quickAction: {
    paddingVertical: 4,
    paddingRight: 17,
  },
  quickActionText: {
    color: '#333333',
    fontSize: 14,
    fontWeight: '600',
  },
  quickDivider: {
    width: 1,
    height: 17,
    backgroundColor: '#DDDDDD',
    marginRight: 17,
  },
  section: {
    paddingVertical: 19,
    borderBottomWidth: 0.7,
    borderBottomColor: '#EEEEEE',
  },
  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    color: '#161616',
    fontSize: 15,
    fontWeight: '600',
  },
  sectionSubtitle: {
    color: '#888888',
    fontSize: 12,
    marginTop: 5,
  },
  optionsContent: {
    marginTop: 17,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
  },
  settingDescription: {
    flex: 1,
  },
  settingTitle: {
    color: '#222222',
    fontSize: 14,
    fontWeight: '500',
  },
  settingSubtitle: {
    color: '#888888',
    fontSize: 12,
    marginTop: 4,
  },
  commentOptions: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 14,
  },
  commentOption: {
    flex: 1,
    minHeight: 42,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 4,
    paddingHorizontal: 4,
  },
  selectedCommentOption: {
    borderColor: '#EC4899',
    backgroundColor: '#FFF4F9',
  },
  commentOptionText: {
    color: '#555555',
    fontSize: 11,
  },
  selectedCommentText: {
    color: '#EC4899',
    fontWeight: '700',
  },
  bottomSpace: {
    height: 15,
  },
  footer: {
    minHeight: 76,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 0.7,
    borderTopColor: '#EEEEEE',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 12,
    gap: 12,
  },
  draftsButton: {
    flex: 1,
    height: 48,
    borderRadius: 9,
    backgroundColor: '#F3F3F3',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  draftsText: {
    color: '#222222',
    fontSize: 14,
    fontWeight: '600',
  },
  postButton: {
    flex: 1.5,
    height: 48,
    borderRadius: 9,
    backgroundColor: '#EC4899',
    justifyContent: 'center',
    alignItems: 'center',
  },
  postButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});


