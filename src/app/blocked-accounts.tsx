import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const PINK = '#EC4899';

type BlockedUser = {
  id: string;
  username: string;
  displayName: string;
};

export default function BlockedAccountsScreen() {
  const router = useRouter();

  const [blockedUsers, setBlockedUsers] = useState<BlockedUser[]>([]);

  const handleUnblock = (user: BlockedUser) => {
    Alert.alert(
      'Unblock account',
      `Are you sure you want to unblock @${user.username}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Unblock',
          onPress: () => {
            setBlockedUsers(current =>
              current.filter(item => item.id !== user.id),
            );
          },
        },
      ],
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color="#111111" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Blocked accounts</Text>

        <View style={styles.headerSpace} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.intro}>
          <View style={styles.iconCircle}>
            <Ionicons
              name="person-remove-outline"
              size={31}
              color={PINK}
            />
          </View>

          <Text style={styles.title}>Manage blocked accounts</Text>

          <Text style={styles.subtitle}>
            Accounts you block cannot interact with you normally on VYNIX.
            You can unblock them at any time.
          </Text>
        </View>

        <View style={styles.listHeader}>
          <Text style={styles.sectionTitle}>BLOCKED ACCOUNTS</Text>

          <Text style={styles.count}>
            {blockedUsers.length}
          </Text>
        </View>

        {blockedUsers.length === 0 ? (
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              <Ionicons
                name="shield-checkmark-outline"
                size={34}
                color="#999999"
              />
            </View>

            <Text style={styles.emptyTitle}>
              No blocked accounts
            </Text>

            <Text style={styles.emptyText}>
              Accounts you block will appear here. You can manage them
              whenever you need.
            </Text>
          </View>
        ) : (
          blockedUsers.map(user => (
            <View key={user.id} style={styles.userRow}>
              <View style={styles.avatar}>
                <Ionicons
                  name="person-outline"
                  size={22}
                  color="#777777"
                />
              </View>

              <View style={styles.userInfo}>
                <Text style={styles.displayName}>
                  {user.displayName}
                </Text>

                <Text style={styles.username}>
                  @{user.username}
                </Text>
              </View>

              <TouchableOpacity
                style={styles.unblockButton}
                onPress={() => handleUnblock(user)}
              >
                <Text style={styles.unblockText}>Unblock</Text>
              </TouchableOpacity>
            </View>
          ))
        )}

        <View style={styles.infoCard}>
          <Ionicons
            name="information-circle-outline"
            size={20}
            color="#7C3AED"
          />

          <Text style={styles.infoText}>
            Blocking and unblocking will become fully active across VYNIX
            once account and privacy services are connected.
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
    paddingTop: 32,
    paddingBottom: 28,
  },
  iconCircle: {
    width: 70,
    height: 70,
    borderRadius: 22,
    backgroundColor: '#FFF0F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: '#111111',
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 20,
    color: '#777777',
    textAlign: 'center',
    marginTop: 9,
    paddingHorizontal: 8,
  },
  listHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    color: '#888888',
  },
  count: {
    fontSize: 13,
    fontWeight: '700',
    color: PINK,
  },
  emptyState: {
    alignItems: 'center',
    paddingHorizontal: 25,
    paddingTop: 55,
    paddingBottom: 45,
  },
  emptyIcon: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#F7F7F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 17,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#222222',
  },
  emptyText: {
    fontSize: 13,
    lineHeight: 20,
    color: '#888888',
    textAlign: 'center',
    marginTop: 8,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F1F1',
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: '#F3F3F3',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  userInfo: {
    flex: 1,
  },
  displayName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#222222',
  },
  username: {
    fontSize: 12,
    color: '#888888',
    marginTop: 4,
  },
  unblockButton: {
    paddingHorizontal: 17,
    paddingVertical: 9,
    borderRadius: 7,
    backgroundColor: '#FFF0F7',
  },
  unblockText: {
    fontSize: 12,
    fontWeight: '700',
    color: PINK,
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
    marginTop: 28,
  },
});