import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

type NotificationType = 'Activity' | 'System';

type NotificationItem = {
  id: string;
  category: NotificationType;
  title: string;
  message: string;
  time: string;
  icon: keyof typeof Ionicons.glyphMap;
  read: boolean;
};

// Real notifications will be supplied by the backend.
const initialNotifications: NotificationItem[] = [];

const filters = ['All', 'Activity', 'System'] as const;

export default function VynixNotificationsScreen() {
  const router = useRouter();

  const [notifications, setNotifications] =
    useState<NotificationItem[]>(initialNotifications);
  const [activeFilter, setActiveFilter] =
    useState<(typeof filters)[number]>('All');
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const unreadCount = notifications.filter(item => !item.read).length;

  const filteredNotifications = useMemo(() => {
    return notifications.filter(item => {
      const matchesFilter =
        activeFilter === 'All' || item.category === activeFilter;

      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        item.title.toLowerCase().includes(query) ||
        item.message.toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    });
  }, [notifications, activeFilter, searchQuery]);

  const markAllAsRead = () => {
    setNotifications(previous =>
      previous.map(item => ({ ...item, read: true }))
    );
  };

  const openNotification = (item: NotificationItem) => {
    setNotifications(previous =>
      previous.map(notification =>
        notification.id === item.id
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const openCreateStory = () => {
    router.push('/create');
  };

  const renderNotification = ({ item }: { item: NotificationItem }) => (
    <TouchableOpacity
      style={styles.notificationRow}
      activeOpacity={0.75}
      onPress={() => openNotification(item)}
      accessibilityRole="button"
      accessibilityLabel={`${item.title}. ${item.message}`}
    >
      <View
        style={[
          styles.iconContainer,
          item.category === 'Activity'
            ? styles.activityIcon
            : styles.systemIcon,
        ]}
      >
        <Ionicons
          name={item.icon}
          size={23}
          color={item.category === 'Activity' ? '#EC4899' : '#B58A35'}
        />
      </View>

      <View style={styles.notificationContent}>
        <View style={styles.titleRow}>
          <Text style={styles.notificationTitle}>{item.title}</Text>
          <Text style={styles.time}>{item.time}</Text>
        </View>

        <Text style={styles.notificationMessage} numberOfLines={2}>
          {item.message}
        </Text>
      </View>

      {!item.read && <View style={styles.unreadDot} />}
    </TouchableOpacity>
  );

  const navigationItems = [
    { name: 'Home', icon: 'home-outline', route: '/' },
    { name: 'Discover', icon: 'compass-outline', route: '/explore' },
    { name: 'Create', icon: 'add', route: '/create' },
    { name: 'Alerts', icon: 'notifications', route: '/notifications' },
    { name: 'Profile', icon: 'person-outline', route: '/profile' },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <StatusBar style="dark" />

      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerEyebrow}>STAY CONNECTED</Text>
          <Text style={styles.headerTitle}>Alerts</Text>
        </View>

        <View style={styles.headerActions}>
          <TouchableOpacity
            style={styles.headerButton}
            activeOpacity={0.7}
            onPress={() => setShowSearch(previous => !previous)}
            accessibilityRole="button"
            accessibilityLabel={showSearch ? 'Close search' : 'Search alerts'}
          >
            <Ionicons
              name={showSearch ? 'close' : 'search'}
              size={23}
              color="#111111"
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.headerButton}
            activeOpacity={0.7}
            onPress={() =>
              Alert.alert(
                'Alert settings',
                'Notification preferences will be available when settings are connected.'
              )
            }
            accessibilityRole="button"
            accessibilityLabel="Alert settings"
          >
            <Ionicons
              name="ellipsis-horizontal"
              size={25}
              color="#111111"
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* SEARCH */}
      {showSearch && (
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={19} color="#888888" />

          <TextInput
            style={styles.searchInput}
            placeholder="Search alerts..."
            placeholderTextColor="#999999"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoFocus
            autoCapitalize="none"
          />

          {searchQuery.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearchQuery('')}
              activeOpacity={0.7}
              accessibilityRole="button"
              accessibilityLabel="Clear search"
            >
              <Ionicons name="close-circle" size={20} color="#888888" />
            </TouchableOpacity>
          )}
        </View>
      )}

      {/* STORIES */}
      <View style={styles.storiesSection}>
        <View style={styles.storiesHeading}>
          <View>
            <Text style={styles.storiesTitle}>Stories</Text>
            <Text style={styles.storiesSubtitle}>
              Share a moment with your community
            </Text>
          </View>

          <TouchableOpacity
            style={styles.createStoryTextButton}
            onPress={openCreateStory}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Create a story"
          >
            <Text style={styles.createStoryText}>Create</Text>
            <Ionicons name="arrow-forward" size={15} color="#EC4899" />
          </TouchableOpacity>
        </View>

        <View style={styles.storyRail}>
          <TouchableOpacity
            style={styles.storyItem}
            onPress={openCreateStory}
            activeOpacity={0.75}
            accessibilityRole="button"
            accessibilityLabel="Create your story"
          >
            <View style={styles.storyOuterRing}>
              <View style={styles.storyInnerCircle}>
                <Ionicons name="person" size={27} color="#A1A1AA" />
              </View>
              <View style={styles.storyAddBadge}>
                <Ionicons name="add" size={15} color="#FFFFFF" />
              </View>
            </View>
            <Text style={styles.storyLabel}>Your story</Text>
          </TouchableOpacity>

          <View style={styles.noStoriesMessage}>
            <Ionicons name="sparkles-outline" size={18} color="#B58A35" />
            <Text style={styles.noStoriesText}>
              Stories from your community will appear here.
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.sectionDivider} />

      {/* FILTER TABS */}
      <View style={styles.filterContainer}>
        {filters.map(filter => (
          <TouchableOpacity
            key={filter}
            onPress={() => setActiveFilter(filter)}
            activeOpacity={0.75}
            style={[
              styles.filterButton,
              activeFilter === filter && styles.activeFilter,
            ]}
            accessibilityRole="button"
            accessibilityState={{ selected: activeFilter === filter }}
          >
            <Text
              style={[
                styles.filterText,
                activeFilter === filter && styles.activeFilterText,
              ]}
            >
              {filter}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* SECTION HEADER */}
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>Recent activity</Text>
          <Text style={styles.sectionSubtitle}>
            {unreadCount} unread {unreadCount === 1 ? 'alert' : 'alerts'}
          </Text>
        </View>

        <TouchableOpacity
          onPress={markAllAsRead}
          disabled={unreadCount === 0}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel="Mark all alerts as read"
        >
          <Text
            style={[
              styles.markReadText,
              unreadCount === 0 && styles.disabledText,
            ]}
          >
            Mark all as read
          </Text>
        </TouchableOpacity>
      </View>

      {/* ALERTS LIST */}
      <FlatList
        data={filteredNotifications}
        renderItem={renderNotification}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIcon}>
              <Ionicons
                name="notifications-outline"
                size={35}
                color="#EC4899"
              />
              <View style={styles.emptyGoldDot} />
            </View>

            <Text style={styles.emptyTitle}>
              {searchQuery.trim()
                ? 'No matching alerts'
                : 'You’re all caught up!'}
            </Text>

            <Text style={styles.emptySubtitle}>
              {searchQuery.trim()
                ? 'Try another search to find an alert.'
                : 'When something happens on VYNIX, your alerts will appear here.'}
            </Text>
          </View>
        }
      />

      {/* BOTTOM NAVIGATION */}
      <View style={styles.bottomNav}>
        {navigationItems.map(item => {
          const active = item.name === 'Alerts';

          return (
            <TouchableOpacity
              key={item.name}
              style={styles.navItem}
              activeOpacity={0.7}
              onPress={() => {
                if (!active) {
                  router.push(item.route as any);
                }
              }}
              accessibilityRole="button"
              accessibilityLabel={item.name}
              accessibilityState={{ selected: active }}
            >
              <View style={styles.navIconContainer}>
                {item.name === 'Create' ? (
                  <View style={styles.createButton}>
                    <Ionicons name="add" size={29} color="#FFFFFF" />
                  </View>
                ) : (
                  <Ionicons
                    name={item.icon as any}
                    size={25}
                    color={active ? '#EC4899' : '#555555'}
                  />
                )}
              </View>

              <Text
                style={[
                  styles.navText,
                  active && styles.activeNavText,
                ]}
              >
                {item.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  header: {
    minHeight: 69,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    backgroundColor: '#FFFFFF',
  },

  headerEyebrow: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 2,
    color: '#B58A35',
    marginBottom: 3,
  },

  headerTitle: {
    fontSize: 26,
    fontWeight: '900',
    color: '#111111',
    letterSpacing: -0.7,
  },

  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  headerButton: {
    width: 40,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 21,
    backgroundColor: '#FAFAFA',
  },

  searchContainer: {
    height: 46,
    marginHorizontal: 18,
    marginBottom: 10,
    paddingHorizontal: 14,
    borderRadius: 14,
    backgroundColor: '#F6F6F6',
    flexDirection: 'row',
    alignItems: 'center',
  },

  searchInput: {
    flex: 1,
    marginLeft: 10,
    color: '#111111',
    fontSize: 14,
  },

  // STORIES
  storiesSection: {
    paddingTop: 15,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
  },

  storiesHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 15,
  },

  storiesTitle: {
    fontSize: 19,
    fontWeight: '900',
    color: '#111111',
    letterSpacing: -0.3,
  },

  storiesSubtitle: {
    fontSize: 11,
    color: '#888888',
    marginTop: 3,
  },

  createStoryTextButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 8,
    paddingHorizontal: 10,
  },

  createStoryText: {
    color: '#EC4899',
    fontSize: 13,
    fontWeight: '800',
  },

  storyRail: {
    minHeight: 91,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    gap: 17,
  },

  storyItem: {
    width: 65,
    alignItems: 'center',
  },

  storyOuterRing: {
    width: 61,
    height: 61,
    borderRadius: 31,
    borderWidth: 2,
    borderColor: '#D5B46A',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF9EB',
  },

  storyInnerCircle: {
    width: 51,
    height: 51,
    borderRadius: 26,
    backgroundColor: '#F2F2F2',
    alignItems: 'center',
    justifyContent: 'center',
  },

  storyAddBadge: {
    position: 'absolute',
    right: -1,
    bottom: -1,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#EC4899',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  storyLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#333333',
    marginTop: 7,
  },

  noStoriesMessage: {
    flex: 1,
    minHeight: 55,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 13,
    backgroundColor: '#FFFCF5',
    borderWidth: 1,
    borderColor: '#F1E6CC',
  },

  noStoriesText: {
    flex: 1,
    color: '#77716A',
    fontSize: 11,
    lineHeight: 16,
  },

  sectionDivider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginHorizontal: 19,
  },

  // FILTERS
  filterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 13,
    gap: 9,
  },

  filterButton: {
    paddingHorizontal: 19,
    paddingVertical: 9,
    borderRadius: 22,
    backgroundColor: '#F3F3F3',
  },

  activeFilter: {
    backgroundColor: '#EC4899',
  },

  filterText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#666666',
  },

  activeFilterText: {
    color: '#FFFFFF',
  },

  // SECTION HEADER
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 19,
    paddingTop: 10,
    paddingBottom: 14,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#111111',
  },

  sectionSubtitle: {
    fontSize: 11,
    color: '#888888',
    marginTop: 4,
  },

  markReadText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#EC4899',
  },

  disabledText: {
    color: '#CCCCCC',
  },

  // NOTIFICATION ROWS
  listContent: {
    paddingHorizontal: 18,
    paddingBottom: 15,
    flexGrow: 1,
  },

  notificationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 0.7,
    borderBottomColor: '#EEEEEE',
  },

  iconContainer: {
    width: 47,
    height: 47,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },

  activityIcon: {
    backgroundColor: '#FCE7F3',
  },

  systemIcon: {
    backgroundColor: '#FFF8E8',
  },

  notificationContent: {
    flex: 1,
  },

  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 5,
  },

  notificationTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#111111',
    flex: 1,
  },

  notificationMessage: {
    fontSize: 12,
    lineHeight: 18,
    color: '#777777',
  },

  time: {
    fontSize: 10,
    color: '#999999',
    marginLeft: 8,
  },

  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#EC4899',
    marginLeft: 10,
  },

  // EMPTY STATE
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 35,
    paddingVertical: 65,
  },

  emptyIcon: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#FCE7F3',
    alignItems: 'center',
    justifyContent: 'center',
  },

  emptyGoldDot: {
    position: 'absolute',
    width: 11,
    height: 11,
    borderRadius: 6,
    right: 10,
    top: 9,
    backgroundColor: '#D5B46A',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },

  emptyTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#111111',
    marginTop: 19,
  },

  emptySubtitle: {
    fontSize: 12,
    lineHeight: 19,
    color: '#888888',
    textAlign: 'center',
    marginTop: 8,
  },

  // BOTTOM NAVIGATION
  bottomNav: {
    minHeight: 69,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 0.7,
    borderTopColor: '#EEEEEE',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingTop: 7,
  },

  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },

  navIconContainer: {
    height: 29,
    alignItems: 'center',
    justifyContent: 'center',
  },

  navText: {
    fontSize: 10,
    color: '#555555',
    fontWeight: '700',
  },

  activeNavText: {
    color: '#EC4899',
    fontWeight: '900',
  },

  createButton: {
    width: 38,
    height: 30,
    borderRadius: 9,
    backgroundColor: '#111111',
    borderWidth: 1.5,
    borderColor: '#D5B46A',
    alignItems: 'center',
    justifyContent: 'center',
  },
});