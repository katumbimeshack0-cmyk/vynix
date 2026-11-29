import React from 'react';
import type { ComponentProps } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

type IconName = ComponentProps<typeof Ionicons>['name'];

const earningsSources: {
  title: string;
  description: string;
  icon: IconName;
}[] = [
  {
    title: 'Shop Seller Earnings',
    description: 'Earnings from completed Shop orders',
    icon: 'storefront-outline',
  },
  {
    title: 'Creator Content Earnings',
    description: 'Eligible earnings from your content',
    icon: 'videocam-outline',
  },
  {
    title: 'Live Rewards',
    description: 'Eligible rewards from live sessions',
    icon: 'gift-outline',
  },
  {
    title: 'Fan Tips',
    description: 'Tips received from your supporters',
    icon: 'heart-outline',
  },
  {
    title: 'Other VYNIX Rewards',
    description: 'Other eligible platform rewards',
    icon: 'trophy-outline',
  },
];

export default function EarningsBreakdownScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={23} color="#171717" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Earnings Breakdown</Text>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.intro}>
          <Text style={styles.introTitle}>Your VYNIX Earnings</Text>
          <Text style={styles.introDescription}>
            A complete overview of your earnings across VYNIX.
          </Text>
        </View>

        <View style={styles.totalCard}>
          <View style={styles.totalHeader}>
            <Text style={styles.totalLabel}>Total Earnings</Text>

            <View style={styles.walletIcon}>
              <Ionicons name="wallet-outline" size={23} color="#7C3AED" />
            </View>
          </View>

          <Text style={styles.totalAmount}>—</Text>

          <Text style={styles.totalCaption}>
            Your combined eligible earnings
          </Text>

          <View style={styles.totalDivider} />

          <Text style={styles.secureText}>
            <Ionicons name="shield-checkmark-outline" size={13} color="#7C3AED" />
            {' '}Secure earnings overview
          </Text>
        </View>

        <View style={styles.balanceRow}>
          <View style={styles.balanceCard}>
            <View style={styles.balanceHeading}>
              <View style={styles.availableDot} />
              <Text style={styles.balanceLabel}>Available</Text>
            </View>

            <Text style={styles.balanceAmount}>—</Text>
            <Text style={styles.balanceCaption}>Ready for withdrawal</Text>
          </View>

          <View style={styles.balanceCard}>
            <View style={styles.balanceHeading}>
              <View style={styles.pendingDot} />
              <Text style={styles.balanceLabel}>Pending</Text>
            </View>

            <Text style={styles.balanceAmount}>—</Text>
            <Text style={styles.balanceCaption}>Awaiting confirmation</Text>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>Earning Sources</Text>
              <Text style={styles.sectionSubtitle}>
                Where your earnings come from
              </Text>
            </View>
          </View>

          <View style={styles.sourceCard}>
            {earningsSources.map((item, index) => (
              <View
                style={[
                  styles.sourceItem,
                  index === earningsSources.length - 1 &&
                    styles.lastSourceItem,
                ]}
                key={item.title}
              >
                <View style={styles.sourceIcon}>
                  <Ionicons name={item.icon} size={21} color="#7C3AED" />
                </View>

                <View style={styles.sourceDetails}>
                  <Text style={styles.sourceTitle}>{item.title}</Text>
                  <Text style={styles.sourceDescription}>
                    {item.description}
                  </Text>
                </View>

                <Text style={styles.sourceAmount}>—</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.notice}>
          <Ionicons
            name="information-circle-outline"
            size={21}
            color="#7C3AED"
          />

          <Text style={styles.noticeText}>
            Earnings are displayed after secure account integration.
            Each earning is counted once, even when it belongs to a
            broader creator earnings category. Pending funds are not
            available for withdrawal.
          </Text>
        </View>

        <View style={styles.footer}>
          <Ionicons name="lock-closed-outline" size={14} color="#999999" />
          <Text style={styles.footerText}>
            Your earnings information is protected.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    height: 58,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  backButton: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    fontSize: 17,
    fontWeight: '700',
    color: '#171717',
    marginLeft: 12,
  },
  headerSpacer: {
    width: 20,
  },
  scrollContent: {
    paddingBottom: 25,
  },
  intro: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 18,
  },
  introTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#171717',
  },
  introDescription: {
    fontSize: 13,
    color: '#888888',
    marginTop: 6,
    lineHeight: 19,
  },
  totalCard: {
    marginHorizontal: 20,
    backgroundColor: '#F8F5FF',
    borderRadius: 17,
    padding: 20,
  },
  totalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666666',
  },
  walletIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  totalAmount: {
    fontSize: 34,
    fontWeight: '800',
    color: '#171717',
    marginTop: 15,
  },
  totalCaption: {
    fontSize: 12,
    color: '#888888',
    marginTop: 5,
  },
  totalDivider: {
    height: 1,
    backgroundColor: '#EAE2FA',
    marginVertical: 17,
  },
  secureText: {
    fontSize: 11,
    color: '#666666',
    fontWeight: '500',
  },
  balanceRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: 14,
    gap: 12,
  },
  balanceCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 13,
    padding: 15,
  },
  balanceHeading: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  availableDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#16A36A',
    marginRight: 7,
  },
  pendingDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#E5A33B',
    marginRight: 7,
  },
  balanceLabel: {
    fontSize: 12,
    color: '#777777',
  },
  balanceAmount: {
    fontSize: 21,
    fontWeight: '800',
    color: '#171717',
    marginTop: 12,
  },
  balanceCaption: {
    fontSize: 10,
    color: '#999999',
    marginTop: 5,
  },
  section: {
    marginTop: 29,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#171717',
  },
  sectionSubtitle: {
    fontSize: 12,
    color: '#999999',
    marginTop: 5,
  },
  sourceCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 14,
    paddingHorizontal: 14,
  },
  sourceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F1F1',
  },
  lastSourceItem: {
    borderBottomWidth: 0,
  },
  sourceIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#F6F2FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sourceDetails: {
    flex: 1,
    marginLeft: 12,
  },
  sourceTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#222222',
  },
  sourceDescription: {
    fontSize: 10,
    color: '#999999',
    marginTop: 5,
  },
  sourceAmount: {
    fontSize: 14,
    fontWeight: '700',
    color: '#222222',
    marginLeft: 8,
  },
  notice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#F8F5FF',
    marginHorizontal: 20,
    marginTop: 22,
    padding: 15,
    borderRadius: 12,
    gap: 10,
  },
  noticeText: {
    flex: 1,
    fontSize: 11,
    lineHeight: 18,
    color: '#666666',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 22,
    gap: 7,
  },
  footerText: {
    fontSize: 10,
    color: '#999999',
  },
});