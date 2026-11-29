
import React, { useState } from 'react';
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

const periods = ['7 Days', '28 Days', '90 Days'];

const analyticsData: Record<
  string,
  {
    views: string;
    followers: string;
    likes: string;
    viewChange: string;
    followerChange: string;
    likeChange: string;
    chart: number[];
    labels: string[];
  }
> = {
  '7 Days': {
    views: '24.8K',
    followers: '+328',
    likes: '8,420',
    viewChange: '+18.6%',
    followerChange: '+12.4%',
    likeChange: '+21.3%',
    chart: [35, 55, 42, 75, 60, 90, 100],
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  },
  '28 Days': {
    views: '96.4K',
    followers: '+1,240',
    likes: '32.8K',
    viewChange: '+24.2%',
    followerChange: '+16.8%',
    likeChange: '+19.5%',
    chart: [40, 55, 45, 70, 65, 85, 100],
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
  },
  '90 Days': {
    views: '284K',
    followers: '+3,860',
    likes: '94.2K',
    viewChange: '+32.5%',
    followerChange: '+22.1%',
    likeChange: '+28.7%',
    chart: [30, 45, 50, 65, 60, 85, 100],
    labels: ['Month 1', 'Month 2', 'Month 3'],
  },
};

const topPosts = [
  {
    id: '1',
    title: 'My latest video',
    views: '12.5K',
    likes: '2,840',
  },
  {
    id: '2',
    title: 'Behind the scenes',
    views: '8,320',
    likes: '1,620',
  },
  {
    id: '3',
    title: 'New creative content',
    views: '4,680',
    likes: '920',
  },
];

export default function AnalyticsScreen() {
  const router = useRouter();
  const [selectedPeriod, setSelectedPeriod] = useState('7 Days');

  const data = analyticsData[selectedPeriod];

  const metrics = [
    {
      title: 'Post Views',
      value: data.views,
      change: data.viewChange,
      icon: 'eye-outline' as const,
    },
    {
      title: 'Net Followers',
      value: data.followers,
      change: data.followerChange,
      icon: 'people-outline' as const,
    },
    {
      title: 'Likes',
      value: data.likes,
      change: data.likeChange,
      icon: 'heart-outline' as const,
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={23} color="#111111" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Analytics</Text>

        <TouchableOpacity style={styles.helpButton}>
          <Ionicons
            name="information-circle-outline"
            size={23}
            color="#555555"
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.intro}>
          <Text style={styles.heading}>Creator performance</Text>
          <Text style={styles.subheading}>
            Track your content and audience growth.
          </Text>
        </View>

        <View style={styles.periodContainer}>
          {periods.map((period) => (
            <TouchableOpacity
              key={period}
              style={[
                styles.periodButton,
                selectedPeriod === period && styles.activePeriod,
              ]}
              onPress={() => setSelectedPeriod(period)}
            >
              <Text
                style={[
                  styles.periodText,
                  selectedPeriod === period && styles.activePeriodText,
                ]}
              >
                {period}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.metricsGrid}>
          {metrics.map((metric) => (
            <View key={metric.title} style={styles.metricCard}>
              <View style={styles.metricTop}>
                <Ionicons
                  name={metric.icon}
                  size={20}
                  color="#EC4899"
                />
                <View style={styles.changeBadge}>
                  <Ionicons
                    name="trending-up"
                    size={12}
                    color="#16834A"
                  />
                  <Text style={styles.changeText}>{metric.change}</Text>
                </View>
              </View>

              <Text style={styles.metricValue}>{metric.value}</Text>
              <Text style={styles.metricTitle}>{metric.title}</Text>
            </View>
          ))}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Post views</Text>
          <Text style={styles.sectionSubtitle}>Performance over time</Text>
        </View>

        <View style={styles.chartCard}>
          <View style={styles.chartTop}>
            <Text style={styles.chartNumber}>{data.views}</Text>
            <Text style={styles.chartLabel}>Total views</Text>
          </View>

          <View style={styles.chart}>
            {data.chart.map((height, index) => (
              <View key={index} style={styles.barColumn}>
                <View style={styles.barBackground}>
                  <View
                    style={[
                      styles.bar,
                      { height: `${height}%` },
                      height === 100 && styles.highlightBar,
                    ]}
                  />
                </View>
                <Text style={styles.barLabel}>
                  {data.labels[index] || ''}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Audience growth</Text>
          <Text style={styles.sectionSubtitle}>
            Your net follower growth
          </Text>
        </View>

        <View style={styles.growthCard}>
          <View style={styles.growthInfo}>
            <View>
              <Text style={styles.growthNumber}>{data.followers}</Text>
              <Text style={styles.growthCaption}>Net new followers</Text>
            </View>

            <View style={styles.growthIcon}>
              <Ionicons
                name="people-outline"
                size={25}
                color="#EC4899"
              />
            </View>
          </View>

          <View style={styles.growthMessage}>
            <Ionicons
              name="trending-up"
              size={16}
              color="#16834A"
            />
            <Text style={styles.growthMessageText}>
              Your audience is growing.
            </Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Top-performing posts</Text>
          <Text style={styles.sectionSubtitle}>
            Your most viewed content
          </Text>
        </View>

        <View style={styles.postsCard}>
          {topPosts.map((post, index) => (
            <View
              key={post.id}
              style={[
                styles.postRow,
                index !== topPosts.length - 1 && styles.postBorder,
              ]}
            >
              <View style={styles.postThumbnail}>
                <Ionicons
                  name="play"
                  size={23}
                  color="#EC4899"
                />
              </View>

              <View style={styles.postDetails}>
                <Text style={styles.postTitle}>{post.title}</Text>
                <View style={styles.postStats}>
                  <Ionicons
                    name="eye-outline"
                    size={14}
                    color="#777777"
                  />
                  <Text style={styles.postStatText}>{post.views}</Text>

                  <Ionicons
                    name="heart-outline"
                    size={14}
                    color="#777777"
                  />
                  <Text style={styles.postStatText}>{post.likes}</Text>
                </View>
              </View>

              <Ionicons
                name="chevron-forward"
                size={19}
                color="#AAAAAA"
              />
            </View>
          ))}
        </View>

        <View style={styles.notice}>
          <Ionicons
            name="information-circle-outline"
            size={18}
            color="#777777"
          />
          <Text style={styles.noticeText}>
            Sample analytics data. Live creator statistics will be
            connected when the VYNIX backend is implemented.
          </Text>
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
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  backButton: {
    width: 38,
    height: 38,
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111111',
  },
  helpButton: {
    width: 38,
    alignItems: 'flex-end',
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingBottom: 35,
  },
  intro: {
    marginTop: 23,
    marginBottom: 20,
  },
  heading: {
    fontSize: 23,
    fontWeight: '800',
    color: '#111111',
  },
  subheading: {
    fontSize: 13,
    color: '#777777',
    marginTop: 6,
  },
  periodContainer: {
    flexDirection: 'row',
    backgroundColor: '#F5F5F5',
    padding: 4,
    borderRadius: 10,
    marginBottom: 20,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
  activePeriod: {
    backgroundColor: '#FFFFFF',
    elevation: 2,
  },
  periodText: {
    fontSize: 12,
    color: '#777777',
    fontWeight: '600',
  },
  activePeriodText: {
    color: '#111111',
    fontWeight: '700',
  },
  metricsGrid: {
    gap: 10,
  },
  metricCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 13,
    padding: 16,
  },
  metricTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  changeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  changeText: {
    fontSize: 11,
    color: '#16834A',
    fontWeight: '700',
  },
  metricValue: {
    fontSize: 25,
    fontWeight: '800',
    color: '#111111',
    marginTop: 12,
  },
  metricTitle: {
    fontSize: 13,
    color: '#777777',
    marginTop: 3,
  },
  sectionHeader: {
    marginTop: 27,
    marginBottom: 13,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111111',
  },
  sectionSubtitle: {
    fontSize: 12,
    color: '#888888',
    marginTop: 4,
  },
  chartCard: {
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 13,
    padding: 16,
  },
  chartTop: {
    marginBottom: 20,
  },
  chartNumber: {
    fontSize: 24,
    fontWeight: '800',
    color: '#111111',
  },
  chartLabel: {
    fontSize: 12,
    color: '#888888',
    marginTop: 3,
  },
  chart: {
    height: 150,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    gap: 7,
  },
  barColumn: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  barBackground: {
    width: '75%',
    height: 112,
    backgroundColor: '#F8EAF1',
    borderRadius: 5,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  bar: {
    width: '100%',
    backgroundColor: '#D9A4C1',
    borderRadius: 5,
  },
  highlightBar: {
    backgroundColor: '#EC4899',
  },
  barLabel: {
    fontSize: 9,
    color: '#888888',
    marginTop: 8,
  },
  growthCard: {
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 13,
    padding: 16,
  },
  growthInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  growthNumber: {
    fontSize: 27,
    fontWeight: '800',
    color: '#111111',
  },
  growthCaption: {
    fontSize: 12,
    color: '#888888',
    marginTop: 4,
  },
  growthIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FCE7F3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  growthMessage: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 17,
  },
  growthMessageText: {
    fontSize: 12,
    color: '#16834A',
    fontWeight: '600',
  },
  postsCard: {
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 13,
    paddingHorizontal: 14,
  },
  postRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
    gap: 12,
  },
  postBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  postThumbnail: {
    width: 49,
    height: 57,
    borderRadius: 7,
    backgroundColor: '#FCE7F3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  postDetails: {
    flex: 1,
  },
  postTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#222222',
  },
  postStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 8,
  },
  postStatText: {
    fontSize: 11,
    color: '#777777',
    marginRight: 7,
  },
  notice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    marginTop: 22,
    paddingHorizontal: 3,
  },
  noticeText: {
    flex: 1,
    fontSize: 11,
    lineHeight: 17,
    color: '#888888',
  },
});
