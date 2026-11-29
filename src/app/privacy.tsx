import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Switch,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const PINK = '#EC4899';
const PURPLE = '#7C3AED';

export default function PrivacyScreen() {
  const router = useRouter();

  const [privateAccount, setPrivateAccount] = useState(false);
  const [activityStatus, setActivityStatus] = useState(true);
  const [suggestAccount, setSuggestAccount] = useState(true);
  const [profileViews, setProfileViews] = useState(false);
  const [videoViews, setVideoViews] = useState(true);

  const toggleRow = (
    title: string,
    description: string,
    value: boolean,
    onChange: (value: boolean) => void,
  ) => (
    <View style={styles.settingRow}>
      <View style={styles.settingText}>
        <Text style={styles.settingTitle}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ false: '#D8D8D8', true: '#F5B4D5' }}
        thumbColor={value ? PINK : '#FFFFFF'}
      />
    </View>
  );

  const navigationRow = (
    title: string,
    description: string,
    icon: keyof typeof Ionicons.glyphMap,
    action: () => void,
  ) => (
    <TouchableOpacity
      style={styles.navigationRow}
      onPress={action}
      activeOpacity={0.7}
    >
      <View style={styles.rowIcon}>
        <Ionicons name={icon} size={21} color="#333333" />
      </View>
      <View style={styles.settingText}>
        <Text style={styles.settingTitle}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
      <Ionicons name="chevron-forward" size={19} color="#AAAAAA" />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color="#111111" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Privacy</Text>

        <View style={styles.headerSpace} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.intro}>
          <View style={styles.privacyIcon}>
            <Ionicons name="shield-checkmark-outline" size={31} color={PURPLE} />
          </View>

          <Text style={styles.heading}>Your privacy matters</Text>

          <Text style={styles.introText}>
            Manage who can see your content, interact with you and discover
            your VYNIX account.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>ACCOUNT PRIVACY</Text>

        {toggleRow(
          'Private account',
          'Only approved followers can view your content.',
          privateAccount,
          setPrivateAccount,
        )}

        <Text style={styles.sectionTitle}>INTERACTIONS</Text>

       {navigationRow(
  'Comments',
  'Choose who can comment on your videos.',
  'chatbubble-outline',
  () => router.push('/comment-settings' as any),
)}

        {navigationRow(
          'Direct messages',
          'Manage who can send you messages.',
          'paper-plane-outline',
         () => router.push('/message-privacy' as any),
        )}

        {navigationRow(
          'Mentions and tags',
          'Control who can mention or tag you.',
          'at-outline',
          () => router.push('/mentions-tags' as any),
        )}

       {navigationRow(
  'Blocked accounts',
  'Manage accounts you have blocked.',
  'person-remove-outline',
 () => router.push('/blocked-accounts' as any),
)}
        <Text style={styles.sectionTitle}>DISCOVERABILITY</Text>

        {toggleRow(
          'Suggest your account to others',
          'Allow VYNIX to recommend your account to other users.',
          suggestAccount,
          setSuggestAccount,
        )}

        {toggleRow(
          'Activity status',
          'Allow eligible users to see when you are active.',
          activityStatus,
          setActivityStatus,
        )}

        <Text style={styles.sectionTitle}>CONTENT AND PROFILE</Text>

        {toggleRow(
          'Profile view history',
          'Control whether profile visits appear in profile view history.',
          profileViews,
          setProfileViews,
        )}

        {toggleRow(
          'Video view history',
          'Control your video viewing history.',
          videoViews,
          setVideoViews,
        )}

        <View style={styles.infoCard}>
          <Ionicons
            name="information-circle-outline"
            size={21}
            color={PURPLE}
          />
          <Text style={styles.infoText}>
            These controls currently demonstrate the VYNIX privacy interface.
            Account-wide privacy enforcement and permanent saving require
            backend integration.
          </Text>
        </View>

        <Text style={styles.footer}>
          VYNIX · Redefining the Digital World.
        </Text>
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
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F1F1',
  },
  backButton: {
    width: 36,
    height: 36,
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111111',
  },
  headerSpace: {
    width: 36,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 35,
  },
  intro: {
    alignItems: 'center',
    paddingTop: 28,
    paddingBottom: 30,
  },
  privacyIcon: {
    width: 68,
    height: 68,
    borderRadius: 22,
    backgroundColor: '#F5F0FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  heading: {
    fontSize: 21,
    fontWeight: '800',
    color: '#111111',
  },
  introText: {
    fontSize: 13,
    lineHeight: 20,
    color: '#777777',
    textAlign: 'center',
    marginTop: 8,
    paddingHorizontal: 12,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    color: '#888888',
    marginTop: 23,
    marginBottom: 8,
  },
  settingRow: {
    minHeight: 76,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F1F1',
    paddingVertical: 12,
  },
  settingText: {
    flex: 1,
    paddingRight: 12,
  },
  settingTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#222222',
  },
  description: {
    fontSize: 12,
    lineHeight: 18,
    color: '#888888',
    marginTop: 4,
  },
  navigationRow: {
    minHeight: 76,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F1F1',
    paddingVertical: 12,
  },
  rowIcon: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: '#F7F7F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#F8F5FF',
    borderRadius: 12,
    padding: 14,
    marginTop: 25,
  },
  infoText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 19,
    color: '#666666',
    marginLeft: 10,
  },
  footer: {
    textAlign: 'center',
    fontSize: 11,
    color: '#AAAAAA',
    marginTop: 27,
  },
});