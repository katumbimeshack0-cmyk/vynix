import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const PINK = '#EC4899';
const BLACK = '#111111';
const GREY = '#777777';

type Permission = 'Everyone' | 'People you follow' | 'Friends' | 'No one';

export default function MentionsTagsScreen() {
  const router = useRouter();

  const [mentionPermission, setMentionPermission] =
    useState<Permission>('Everyone');

  const [tagPermission, setTagPermission] =
    useState<Permission>('Friends');

  const [reviewTags, setReviewTags] = useState(true);

  const choosePermission = (
    title: string,
    current: Permission,
    onSelect: (value: Permission) => void,
  ) => {
    const options: Permission[] = [
      'Everyone',
      'People you follow',
      'Friends',
      'No one',
    ];

    Alert.alert(
      title,
      'Choose who can interact with you.',
      [
        ...options.map(option => ({
          text: `${current === option ? '✓ ' : ''}${option}`,
          onPress: () => onSelect(option),
        })),
        { text: 'Cancel', style: 'cancel' as const },
      ],
    );
  };

  const permissionRow = (
    title: string,
    description: string,
    value: Permission,
    onPress: () => void,
  ) => (
    <TouchableOpacity
      style={styles.permissionRow}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.rowText}>
        <Text style={styles.rowTitle}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>

      <View style={styles.selectedValue}>
        <Text style={styles.selectedText}>{value}</Text>
        <Ionicons name="chevron-forward" size={18} color={GREY} />
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color={BLACK} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Mentions & Tags</Text>

        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.intro}>
          <Text style={styles.pageTitle}>Mentions & tags</Text>
          <Text style={styles.pageDescription}>
            Manage who can mention you or tag you in their VYNIX content.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>MENTIONS</Text>

        {permissionRow(
          'Who can mention you',
          'Choose who can mention your username in posts and comments.',
          mentionPermission,
          () =>
            choosePermission(
              'Who can mention you?',
              mentionPermission,
              setMentionPermission,
            ),
        )}

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>TAGS</Text>

        {permissionRow(
          'Who can tag you',
          'Control who can tag your account in their content.',
          tagPermission,
          () =>
            choosePermission(
              'Who can tag you?',
              tagPermission,
              setTagPermission,
            ),
        )}

        <View style={styles.divider} />

        <View style={styles.toggleRow}>
          <View style={styles.rowText}>
            <Text style={styles.rowTitle}>Review tags before they appear</Text>
            <Text style={styles.description}>
              Approve tags before they become visible on your profile.
            </Text>
          </View>

          <TouchableOpacity
            style={[
              styles.toggle,
              reviewTags && styles.toggleActive,
            ]}
            onPress={() => setReviewTags(!reviewTags)}
            activeOpacity={0.8}
          >
            <View
              style={[
                styles.toggleThumb,
                reviewTags && styles.toggleThumbActive,
              ]}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>ADDITIONAL INFORMATION</Text>

        <View style={styles.infoCard}>
          <Ionicons
            name="information-circle-outline"
            size={21}
            color={PINK}
          />

          <Text style={styles.infoText}>
            You can change these preferences whenever you want. People who
            cannot mention or tag you will not be able to use those features
            with your account once privacy settings are connected.
          </Text>
        </View>

        <View style={styles.previewNotice}>
          <Text style={styles.previewTitle}>Privacy preview</Text>
          <Text style={styles.previewText}>
            These preferences currently work as a local screen preview.
            Backend integration is required to enforce them across VYNIX.
          </Text>
        </View>

        <View style={{ height: 35 }} />
      </ScrollView>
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
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: BLACK,
  },
  intro: {
    paddingHorizontal: 20,
    paddingTop: 26,
    paddingBottom: 25,
  },
  pageTitle: {
    fontSize: 25,
    fontWeight: '800',
    color: BLACK,
    marginBottom: 8,
  },
  pageDescription: {
    fontSize: 14,
    lineHeight: 21,
    color: GREY,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: GREY,
    letterSpacing: 0.8,
    marginHorizontal: 20,
    marginTop: 18,
    marginBottom: 8,
  },
  permissionRow: {
    minHeight: 82,
    paddingHorizontal: 20,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowText: {
    flex: 1,
    paddingRight: 12,
  },
  rowTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: BLACK,
    marginBottom: 5,
  },
  description: {
    fontSize: 12,
    lineHeight: 18,
    color: GREY,
  },
  selectedValue: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  selectedText: {
    fontSize: 12,
    color: PINK,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: '#EEEEEE',
    marginHorizontal: 20,
  },
  toggleRow: {
    minHeight: 88,
    paddingHorizontal: 20,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  toggle: {
    width: 48,
    height: 28,
    borderRadius: 20,
    backgroundColor: '#D8D8D8',
    padding: 3,
    justifyContent: 'center',
  },
  toggleActive: {
    backgroundColor: '#F5B5D5',
  },
  toggleThumb: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#FFFFFF',
  },
  toggleThumbActive: {
    alignSelf: 'flex-end',
    backgroundColor: PINK,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginHorizontal: 20,
    marginTop: 12,
    padding: 15,
    backgroundColor: '#FFF5FA',
    borderRadius: 12,
    gap: 10,
  },
  infoText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 19,
    color: '#666666',
  },
  previewNotice: {
    marginHorizontal: 20,
    marginTop: 18,
    padding: 15,
    backgroundColor: '#F7F7F7',
    borderRadius: 12,
  },
  previewTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: BLACK,
    marginBottom: 6,
  },
  previewText: {
    fontSize: 12,
    lineHeight: 19,
    color: GREY,
  },
});