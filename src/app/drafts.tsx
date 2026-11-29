import React, { useCallback, useState } from 'react';
import { Directory, File, Paths } from 'expo-file-system';
import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

import { StatusBar } from 'expo-status-bar';
import { useFocusEffect, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as VideoThumbnails from 'expo-video-thumbnails';

interface Draft {
  id: string;
  uri: string;
  type: string;
  caption?: string;
  productName?: string;
  productPrice?: string;
  productDetails?: string;
  productId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export default function DraftsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [manageMode, setManageMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [videoThumbnails, setVideoThumbnails] = useState<
  Record<string, string>
>({});

 const loadDrafts = useCallback(async () => {
  try {
    const savedDrafts = await AsyncStorage.getItem('vynix_saved_drafts');
    const parsedDrafts: Draft[] = savedDrafts
      ? JSON.parse(savedDrafts)
      : [];

    const validDrafts = Array.isArray(parsedDrafts)
      ? parsedDrafts
      : [];

    setDrafts(validDrafts);

    const thumbnails: Record<string, string> = {};

    await Promise.all(
      validDrafts
        .filter(draft => draft.type === 'video')
        .map(async draft => {
          try {
            const result = await VideoThumbnails.getThumbnailAsync(
              draft.uri,
              { time: 1000 }
            );

            thumbnails[draft.id] = result.uri;
          } catch {
            // Keep the video placeholder if thumbnail generation fails.
          }
        })
    );

    setVideoThumbnails(thumbnails);
  } catch {
    Alert.alert(
      'Unable to load drafts',
      'Please try opening your drafts again.'
    );
  }
}, []);

  useFocusEffect(
    useCallback(() => {
      loadDrafts();
    }, [loadDrafts])
  );

  const toggleSelection = (id: string) => {
    setSelectedIds(current =>
      current.includes(id)
        ? current.filter(item => item !== id)
        : [...current, id]
    );
  };

  const openDraft = (draft: Draft) => {
    if (manageMode) {
      toggleSelection(draft.id);
      return;
    }

    router.push({
      pathname: '/preview',
      params: {
        uri: draft.uri,
        type: draft.type,
        caption: draft.caption || '',
        productName: draft.productName || '',
        productPrice: draft.productPrice || '',
        productDetails: draft.productDetails || '',
        productId: draft.productId || '',
        draftId: draft.id,
      },
    });
  };

  const deleteSelectedDrafts = () => {
    if (selectedIds.length === 0) {
      Alert.alert('Select drafts', 'Choose at least one draft to delete.');
      return;
    }

    Alert.alert(
      'Delete selected drafts?',
      `You are about to delete ${selectedIds.length} draft(s). This cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
             const remainingDrafts = drafts.filter(
  draft => !selectedIds.includes(draft.id)
);

const deletedDrafts = drafts.filter(
  draft => selectedIds.includes(draft.id)
);

// Save the updated draft list first.
await AsyncStorage.setItem(
  'vynix_saved_drafts',
  JSON.stringify(remainingDrafts)
);

// Clean up only files inside VYNIX draft storage.
const draftDirectory = new Directory(
  Paths.document,
  'vynix-drafts'
);

if (draftDirectory.exists) {
  const ownedFolderUri = draftDirectory.uri.endsWith('/')
    ? draftDirectory.uri
    : `${draftDirectory.uri}/`;

  for (const draft of deletedDrafts) {
    try {
      const mediaFile = new File(draft.uri);

      if (
        mediaFile.uri.startsWith(ownedFolderUri) &&
        mediaFile.exists
      ) {
        mediaFile.delete();
      }
    } catch {
      // Keep deletion safe if an individual file cannot be removed.
    }
  }
}
             

              setDrafts(remainingDrafts);
              setSelectedIds([]);
              setManageMode(false);
            } catch {
              Alert.alert(
                'Unable to delete',
                'Please try again.'
              );
            }
          },
        },
      ]
    );
  };

  const formatDate = (date?: string) => {
    if (!date) return '';

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return '';

    return parsedDate.toLocaleDateString();
  };

  const renderDraft = ({ item }: { item: Draft }) => {
    const selected = selectedIds.includes(item.id);

    return (
      <TouchableOpacity
        activeOpacity={0.85}
        style={styles.draftItem}
        onPress={() => openDraft(item)}
      >
        <View style={styles.thumbnailContainer}>
         {item.type === 'image' ? (
  <Image
    source={{ uri: item.uri }}
    style={styles.thumbnail}
    resizeMode="cover"
  />
) : videoThumbnails[item.id] ? (
  <Image
    source={{ uri: videoThumbnails[item.id] }}
    style={styles.thumbnail}
    resizeMode="cover"
  />
) : (
  <View style={styles.videoThumbnail}>
    <Ionicons
      name="play"
      size={30}
      color="#FFFFFF"
    />
    <Text style={styles.videoLabel}>VIDEO</Text>
  </View>
)}
          {item.type === 'video' && (
            <View style={styles.videoBadge}>
              <Ionicons
                name="play"
                size={10}
                color="#FFFFFF"
              />
            </View>
          )}

          {item.productName ? (
            <View style={styles.productBadge}>
              <Text style={styles.productBadgeText}>PRODUCT</Text>
            </View>
          ) : null}

          {manageMode && (
            <View
              style={[
                styles.selectionCircle,
                selected && styles.selectionCircleActive,
              ]}
            >
              {selected && (
                <Ionicons
                  name="checkmark"
                  size={15}
                  color="#FFFFFF"
                />
              )}
            </View>
          )}
        </View>

        <Text style={styles.caption} numberOfLines={2}>
          {item.caption || 'No caption'}
        </Text>

        <Text style={styles.date}>
          {formatDate(item.updatedAt || item.createdAt)}
        </Text>
      </TouchableOpacity>
    );
  };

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
      <StatusBar style="dark" />

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons
            name="arrow-back"
            size={25}
            color="#000000"
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Drafts</Text>

        <TouchableOpacity
          style={styles.manageButton}
          onPress={() => {
            setManageMode(current => !current);
            setSelectedIds([]);
          }}
        >
          <Text style={styles.manageText}>
            {manageMode ? 'Done' : 'Manage'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.summary}>
        <Text style={styles.countText}>
          {drafts.length} {drafts.length === 1 ? 'draft' : 'drafts'}
        </Text>

        {manageMode && (
          <TouchableOpacity
            onPress={() => {
              setSelectedIds(
                selectedIds.length === drafts.length
                  ? []
                  : drafts.map(draft => draft.id)
              );
            }}
          >
            <Text style={styles.selectAllText}>
              {selectedIds.length === drafts.length
                ? 'Deselect all'
                : 'Select all'}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {drafts.length === 0 ? (
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIcon}>
            <Ionicons
              name="folder-open-outline"
              size={42}
              color="#999999"
            />
          </View>

          <Text style={styles.emptyTitle}>No drafts yet</Text>

          <Text style={styles.emptyDescription}>
            Your saved photos and videos will appear here.
          </Text>

          <TouchableOpacity
            style={styles.createButton}
            onPress={() => router.push('/create')}
          >
            <Text style={styles.createButtonText}>Create a post</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={drafts}
          renderItem={renderDraft}
          keyExtractor={item => item.id}
          numColumns={3}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.grid}
          columnWrapperStyle={styles.row}
        />
      )}

      {manageMode && selectedIds.length > 0 && (
        <View style={styles.bottomAction}>
          <TouchableOpacity
            style={styles.deleteButton}
            onPress={deleteSelectedDrafts}
          >
            <Ionicons
              name="trash-outline"
              size={19}
              color="#FFFFFF"
            />
            <Text style={styles.deleteButtonText}>
              Delete ({selectedIds.length})
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    height: 54,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F1F1',
  },
  backButton: {
    width: 45,
    height: 45,
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000000',
  },
  manageButton: {
    minWidth: 45,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  manageText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#EC4899',
  },
  summary: {
    height: 48,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  countText: {
    fontSize: 13,
    color: '#777777',
  },
  selectAllText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#EC4899',
  },
  grid: {
    paddingBottom: 24,
  },
  row: {
    justifyContent: 'flex-start',
  },
  draftItem: {
    width: '33.333%',
    paddingHorizontal: 2,
    marginBottom: 12,
  },
  thumbnailContainer: {
    width: '100%',
    aspectRatio: 0.75,
    backgroundColor: '#F2F2F2',
    position: 'relative',
    overflow: 'hidden',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  videoThumbnail: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#333333',
  },
  videoLabel: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
    marginTop: 6,
    letterSpacing: 1,
  },
  videoBadge: {
    position: 'absolute',
    right: 7,
    bottom: 7,
  },
  productBadge: {
    position: 'absolute',
    left: 5,
    bottom: 6,
    backgroundColor: '#EC4899',
    paddingHorizontal: 5,
    paddingVertical: 3,
    borderRadius: 3,
  },
  productBadgeText: {
    color: '#FFFFFF',
    fontSize: 8,
    fontWeight: '700',
  },
  selectionCircle: {
    position: 'absolute',
    top: 7,
    right: 7,
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    backgroundColor: 'rgba(0,0,0,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectionCircleActive: {
    backgroundColor: '#EC4899',
    borderColor: '#EC4899',
  },
  caption: {
    fontSize: 11,
    color: '#222222',
    marginTop: 5,
    paddingHorizontal: 4,
  },
  date: {
    fontSize: 10,
    color: '#999999',
    marginTop: 3,
    paddingHorizontal: 4,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 35,
  },
  emptyIcon: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#000000',
  },
  emptyDescription: {
    fontSize: 14,
    color: '#888888',
    textAlign: 'center',
    lineHeight: 21,
    marginTop: 8,
  },
  createButton: {
    backgroundColor: '#EC4899',
    paddingHorizontal: 27,
    paddingVertical: 12,
    borderRadius: 7,
    marginTop: 23,
  },
  createButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  bottomAction: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 12,
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
    backgroundColor: '#FFFFFF',
  },
  deleteButton: {
    height: 48,
    backgroundColor: '#EC4899',
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },
  deleteButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});