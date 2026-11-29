
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function BoostDashboardScreen() {
  const router = useRouter();

  const metrics = [
    { label: 'Total Views', value: '0', icon: 'eye-outline' as const },
    { label: 'Profile Visits', value: '0', icon: 'person-outline' as const },
    { label: 'New Followers', value: '0', icon: 'people-outline' as const },
  ];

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
        <Text style={styles.headerTitle}>Boost Dashboard</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.heading}>Your promotion performance</Text>
          <Text style={styles.subtitle}>
            Track how your boosted content performs and reaches more people.
          </Text>

          <View style={styles.summaryCard}>
            <View style={styles.summaryTop}>
              <View>
                <Text style={styles.summaryLabel}>Total promotion spend</Text>
                <Text style={styles.summaryValue}>KSh 0.00</Text>
              </View>
              <View style={styles.summaryIcon}>
                <Ionicons name="trending-up-outline" size={24} color="#EC4899" />
              </View>
            </View>
            <Text style={styles.summaryNote}>
              Your promotion spending will appear here.
            </Text>
          </View>

          <Text style={styles.sectionTitle}>Performance overview</Text>

          <View style={styles.metricsGrid}>
            {metrics.map((metric) => (
              <View style={styles.metricCard} key={metric.label}>
                <Ionicons name={metric.icon} size={22} color="#EC4899" />
                <Text style={styles.metricValue}>{metric.value}</Text>
                <Text style={styles.metricLabel}>{metric.label}</Text>
              </View>
            ))}
          </View>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Your promotions</Text>
            <Text style={styles.activeCount}>0 campaigns</Text>
          </View>

          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              <Ionicons name="megaphone-outline" size={32} color="#EC4899" />
            </View>
            <Text style={styles.emptyTitle}>No promotions yet</Text>
            <Text style={styles.emptyDescription}>
              Create your first content promotion to start reaching a wider
              audience.
            </Text>
            <TouchableOpacity
              style={styles.createButton}
              onPress={() => router.push('/create' as any)}
              activeOpacity={0.85}
            >
              <Text style={styles.createButtonText}>Create Promotion</Text>
              <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          <View style={styles.notice}>
            <Ionicons name="information-circle-outline" size={19} color="#888888" />
            <Text style={styles.noticeText}>
              Performance figures are placeholders until promotion campaigns,
              payments and analytics are connected to the VYNIX backend.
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
    fontSize: 24,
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
  summaryCard: {
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 14,
    padding: 18,
    marginBottom: 30,
  },
  summaryTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  summaryLabel: {
    fontSize: 13,
    color: '#777777',
  },
  summaryValue: {
    fontSize: 27,
    fontWeight: '800',
    color: '#111111',
    marginTop: 8,
  },
  summaryIcon: {
    width: 46,
    height: 46,
    borderRadius: 13,
    backgroundColor: '#FCE7F3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryNote: {
    fontSize: 12,
    color: '#999999',
    marginTop: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111111',
  },
  metricsGrid: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
    marginBottom: 30,
  },
  metricCard: {
    flex: 1,
    minHeight: 112,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 12,
    padding: 12,
  },
  metricValue: {
    fontSize: 21,
    fontWeight: '800',
    color: '#111111',
    marginTop: 12,
  },
  metricLabel: {
    fontSize: 11,
    color: '#888888',
    marginTop: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  activeCount: {
    fontSize: 12,
    color: '#888888',
  },
  emptyState: {
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 14,
    paddingHorizontal: 22,
    paddingVertical: 28,
  },
  emptyIcon: {
    width: 64,
    height: 64,
    borderRadius: 18,
    backgroundColor: '#FCE7F3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111111',
    marginTop: 16,
  },
  emptyDescription: {
    fontSize: 13,
    lineHeight: 20,
    color: '#888888',
    textAlign: 'center',
    marginTop: 8,
  },
  createButton: {
    height: 48,
    backgroundColor: '#EC4899',
    borderRadius: 11,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    marginTop: 20,
  },
  createButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  notice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 22,
  },
  noticeText: {
    flex: 1,
    fontSize: 11,
    lineHeight: 17,
    color: '#999999',
    marginLeft: 8,
  },
});