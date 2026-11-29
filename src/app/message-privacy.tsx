import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  ScrollView,
  Switch,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const PINK = '#EC4899';
const BLACK = '#111111';
const GREY = '#777777';
const LIGHT_GREY = '#EEEEEE';

export default function MessagePrivacyScreen() {
  const router = useRouter();

  const [messagePermission, setMessagePermission] = useState('Friends');
  const [readReceipts, setReadReceipts] = useState(true);
  const [messageRequests, setMessageRequests] = useState(true);
  const [groupInvitations, setGroupInvitations] = useState('Friends');
  const [filteredMessages, setFilteredMessages] = useState(true);

  const chooseOption = (
    title: string,
    options: string[],
    selected: string,
    onSelect: (value: string) => void,
  ) => {
    Alert.alert(
      title,
      'Choose your preferred setting.',
      [
        ...options.map(option => ({
          text: `${selected === option ? '✓ ' : ''}${option}`,
          onPress: () => onSelect(option),
        })),
        { text: 'Cancel', style: 'cancel' as const },
      ],
    );
  };

  const settingRow = (
    title: string,
    description: string,
    value: boolean,
    onChange: (value: boolean) => void,
  ) => (
    <View style={styles.settingRow}>
      <View style={styles.settingText}>
        <Text style={styles.rowTitle}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ false: '#D8D8D8', true: '#F5B5D5' }}
        thumbColor={value ? PINK : '#FFFFFF'}
      />
    </View>
  );

  const navigationRow = (
    title: string,
    description: string,
    icon: keyof typeof Ionicons.glyphMap,
    onPress: () => void,
  ) => (
    <TouchableOpacity
      style={styles.navigationRow}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.navigationIcon}>
        <Ionicons name={icon} size={21} color={BLACK} />
      </View>

      <View style={styles.settingText}>
        <Text style={styles.rowTitle}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>

      <Ionicons name="chevron-forward" size={19} color="#999999" />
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
          <Ionicons name="arrow-back" size={24} color={BLACK} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Direct Messages</Text>

        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.intro}>
          <Text style={styles.pageTitle}>Message privacy</Text>
          <Text style={styles.pageDescription}>
            Control who can contact you and how your messages work on VYNIX.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>WHO CAN CONTACT YOU</Text>

        <TouchableOpacity
          style={styles.optionRow}
          onPress={() =>
            chooseOption(
              'Who can send you messages?',
              ['Everyone', 'Friends', 'No one'],
              messagePermission,
              setMessagePermission,
            )
          }
        >
          <View style={styles.settingText}>
            <Text style={styles.rowTitle}>Who can send you messages</Text>
            <Text style={styles.description}>
              Choose who is allowed to message you.
            </Text>
          </View>

          <View style={styles.selectedValue}>
            <Text style={styles.selectedText}>{messagePermission}</Text>
            <Ionicons name="chevron-forward" size={17} color={GREY} />
          </View>
        </TouchableOpacity>

        {settingRow(
          'Message requests',
          'Allow messages from people outside your friends list to appear as requests.',
          messageRequests,
          setMessageRequests,
        )}

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>MESSAGE CONTROLS</Text>

        {settingRow(
          'Read receipts',
          'Allow people to know when you have read their messages.',
          readReceipts,
          setReadReceipts,
        )}

        <View style={styles.divider} />

        <TouchableOpacity
          style={styles.optionRow}
          onPress={() =>
            chooseOption(
              'Who can invite you to groups?',
              ['Everyone', 'Friends', 'No one'],
              groupInvitations,
              setGroupInvitations,
            )
          }
        >
          <View style={styles.settingText}>
            <Text style={styles.rowTitle}>Group invitations</Text>
            <Text style={styles.description}>
              Control who can add you to group conversations.
            </Text>
          </View>

          <View style={styles.selectedValue}>
            <Text style={styles.selectedText}>{groupInvitations}</Text>
            <Ionicons name="chevron-forward" size={17} color={GREY} />
          </View>
        </TouchableOpacity>

        {settingRow(
          'Filter unwanted messages',
          'Help keep suspicious and unwanted messages out of your inbox.',
          filteredMessages,
          setFilteredMessages,
        )}

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>MORE OPTIONS</Text>

        {navigationRow(
          'Message requests',
          'Review messages from people you do not follow.',
          'mail-unread-outline',
          () => Alert.alert(
            'Message requests',
            'Your message request inbox will be available when messaging is connected.',
          ),
        )}

        {navigationRow(
          'Blocked accounts',
          'Manage people who cannot contact you.',
          'person-remove-outline',
          () => router.push('/blocked-accounts' as any),
        )}

        <View style={styles.notice}>
          <Ionicons
            name="information-circle-outline"
            size={20}
            color={PINK}
          />
          <Text style={styles.noticeText}>
            These settings are currently saved as a local preview. Backend
            integration is required to enforce your privacy choices across
            your VYNIX account.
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
    borderBottomColor: LIGHT_GREY,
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
    paddingTop: 25,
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
    marginTop: 17,
    marginBottom: 8,
  },
  optionRow: {
    minHeight: 76,
    paddingHorizontal: 20,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  settingRow: {
    minHeight: 78,
    paddingHorizontal: 20,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  settingText: {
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
    fontSize: 13,
    color: PINK,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: LIGHT_GREY,
    marginHorizontal: 20,
  },
  navigationRow: {
    minHeight: 76,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  navigationIcon: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: '#F7F7F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },
  notice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFF5FA',
    marginHorizontal: 20,
    marginTop: 25,
    padding: 14,
    borderRadius: 12,
    gap: 10,
  },
  noticeText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 19,
    color: '#666666',
  },
});