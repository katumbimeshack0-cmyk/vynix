
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const actions = [
  {
    title: 'Complete your business profile',
    description: 'Add your business name, logo and description.',
    icon: 'business-outline' as const,
    label: 'Profile setup',
  },
  {
    title: 'Verify your business account',
    description: 'Build trust with customers through verification.',
    icon: 'shield-checkmark-outline' as const,
    label: 'Verification',
    route: '/verify-account',
  },
  {
    title: 'Explore creator analytics',
    description: 'Understand your audience and content performance.',
    icon: 'analytics-outline' as const,
    label: 'Insights',
    route: '/analytics',
  },
  {
    title: 'Explore business tools',
    description: 'Discover tools designed to support your growth.',
    icon: 'grid-outline' as const,
    label: 'Business tools',
    route: '/recommended-tools',
  },
];

export default function RecommendedActionsScreen() {
  const router = useRouter();

  const handleAction = (title: string, route?: string) => {
    if (route) {
      router.push(route as any);
    } else {
      Alert.alert(
        title,
        'Business profile management will be available in a future update.'
      );
    }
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

        <Text style={styles.headerTitle}>Recommended Actions</Text>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.heading}>Grow your business</Text>

          <Text style={styles.subtitle}>
            Take these steps to strengthen your presence and discover more
            opportunities on VYNIX.
          </Text>

          <View style={styles.progressCard}>
            <View style={styles.progressTop}>
              <Text style={styles.progressTitle}>Business setup</Text>
              <Text style={styles.progressValue}>Getting started</Text>
            </View>

            <View style={styles.progressTrack}>
              <View style={styles.progressFill} />
            </View>

            <Text style={styles.progressNote}>
              Complete your business setup to get started.
            </Text>
          </View>

          <Text style={styles.sectionTitle}>Recommended for you</Text>

          {actions.map((action, index) => (
            <TouchableOpacity
              key={action.title}
              style={styles.actionRow}
              onPress={() => handleAction(action.title, action.route)}
              activeOpacity={0.75}
            >
              <View style={styles.iconContainer}>
                <Ionicons name={action.icon} size={23} color="#EC4899" />
              </View>

              <View style={styles.actionContent}>
                <Text style={styles.actionLabel}>{action.label}</Text>
                <Text style={styles.actionTitle}>{action.title}</Text>
                <Text style={styles.actionDescription}>
                  {action.description}
                </Text>
              </View>

              <Ionicons name="chevron-forward" size={19} color="#999999" />
            </TouchableOpacity>
          ))}

          <View style={styles.footer}>
            <Ionicons name="information-circle-outline" size={18} color="#888888" />
            <Text style={styles.footerText}>
              Recommendations may change as VYNIX adds more business features.
            </Text>
          </View>
        </View>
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
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  backButton: {
    width: 38,
    height: 38,
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    color: '#111111',
    marginLeft: 10,
  },
  headerSpacer: {
    width: 25,
  },
  content: {
    padding: 22,
    paddingBottom: 40,
  },
  heading: {
    fontSize: 25,
    fontWeight: '800',
    color: '#111111',
    marginTop: 12,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 22,
    color: '#777777',
    marginTop: 9,
    marginBottom: 24,
  },
  progressCard: {
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 14,
    padding: 16,
    marginBottom: 30,
  },
  progressTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#222222',
  },
  progressValue: {
    fontSize: 12,
    color: '#EC4899',
    fontWeight: '600',
  },
  progressTrack: {
    height: 6,
    borderRadius: 5,
    backgroundColor: '#EEEEEE',
    marginTop: 17,
    overflow: 'hidden',
  },
  progressFill: {
    width: '10%',
    height: 6,
    borderRadius: 5,
    backgroundColor: '#EC4899',
  },
  progressNote: {
    fontSize: 12,
    color: '#888888',
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111111',
    marginBottom: 8,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  iconContainer: {
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: '#FCE7F3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionContent: {
    flex: 1,
    marginLeft: 13,
    marginRight: 8,
  },
  actionLabel: {
    fontSize: 10,
    color: '#EC4899',
    fontWeight: '700',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#222222',
  },
  actionDescription: {
    fontSize: 12,
    lineHeight: 18,
    color: '#888888',
    marginTop: 4,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 24,
  },
  footerText: {
    flex: 1,
    fontSize: 11,
    lineHeight: 17,
    color: '#999999',
    marginLeft: 8,
  },
});
