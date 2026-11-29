
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

const giftTypes = [
  {
    name: 'Basic Gifts',
    description: 'Everyday gifts from your supporters.',
    icon: 'gift-outline' as const,
    details:
      'Basic Gifts allow viewers to show appreciation by sending everyday virtual gifts using VYNIX Coins.',
  },
  {
    name: 'Premium Gifts',
    description: 'Special gifts with higher coin values.',
    icon: 'diamond-outline' as const,
    details:
      'Premium Gifts are special virtual gifts with higher coin values, designed to give creators additional support.',
  },
  {
    name: 'Live Support',
    description: 'Support received during your live sessions.',
    icon: 'heart-outline' as const,
    details:
      'Live Support allows viewers to support you directly while you are hosting a live session.',
  },
];

const rewardSteps = [
  {
    number: '1',
    title: 'Go Live',
    description: 'Start a live session when your account is eligible.',
    details:
      'Start a live broadcast from your VYNIX account. Live gifting will be available when your account meets the required eligibility conditions.',
  },
  {
    number: '2',
    title: 'Receive Gifts',
    description: 'Viewers can send supported virtual gifts using VYNIX Coins.',
    details:
      'During your live session, viewers can select available virtual gifts and send them using their VYNIX Coins.',
  },
  {
    number: '3',
    title: 'Track Earnings',
    description: 'Eligible rewards are recorded in your creator earnings.',
    details:
      'Eligible gift rewards can be reflected in your creator earnings once the gifting and reward systems are enabled for your account.',
  },
];

export default function LiveRewardsScreen() {
  const router = useRouter();

  const showDetails = (title: string, details: string) => {
    Alert.alert(title, details, [
      { text: 'Got it', style: 'default' },
    ]);
  };

  return (
    <SafeAreaView
      style={styles.container}
      edges={['top', 'bottom']}
    >
      <StatusBar style="dark" />

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Ionicons
            name="arrow-back"
            size={24}
            color="#111111"
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          Gifts & Live Rewards
        </Text>

        <View style={styles.headerRight} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* INTRODUCTION */}
        <View style={styles.intro}>
          <Text style={styles.title}>Live rewards</Text>

          <Text style={styles.subtitle}>
            Receive gifts from your audience and build stronger connections
            during live sessions.
          </Text>
        </View>

        {/* REWARDS OVERVIEW */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryIcon}>
            <Ionicons
              name="gift-outline"
              size={25}
              color="#EC4899"
            />
          </View>

          <Text style={styles.summaryLabel}>
            LIVE REWARDS
          </Text>

          <Text style={styles.summaryTitle}>
            Your rewards overview
          </Text>

          <Text style={styles.summaryDescription}>
            Your received gifts and eligible rewards will appear here when
            live gifting is enabled for your account.
          </Text>

          <View style={styles.statusDivider} />

          <View style={styles.statusRow}>
            <Text style={styles.statusLabel}>
              Gifting status
            </Text>

            <Text style={styles.statusValue}>
              Setup required
            </Text>
          </View>
        </View>

        {/* GIFT CATEGORIES */}
        <Text style={styles.sectionTitle}>
          GIFT CATEGORIES
        </Text>

        <View style={styles.listCard}>
          {giftTypes.map((gift, index) => (
            <TouchableOpacity
              key={gift.name}
              style={[
                styles.giftRow,
                index !== giftTypes.length - 1 &&
                  styles.rowBorder,
              ]}
              activeOpacity={0.7}
              onPress={() =>
                showDetails(gift.name, gift.details)
              }
              accessibilityRole="button"
              accessibilityLabel={`${gift.name}. ${gift.description}`}
            >
              <View style={styles.giftIcon}>
                <Ionicons
                  name={gift.icon}
                  size={22}
                  color="#222222"
                />
              </View>

              <View style={styles.giftContent}>
                <Text style={styles.giftTitle}>
                  {gift.name}
                </Text>

                <Text style={styles.giftDescription}>
                  {gift.description}
                </Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={18}
                color="#AAAAAA"
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* HOW LIVE REWARDS WORK */}
        <Text style={styles.sectionTitle}>
          HOW LIVE REWARDS WORK
        </Text>

        <View style={styles.stepsCard}>
          {rewardSteps.map((step, index) => (
            <TouchableOpacity
              key={step.number}
              style={[
                styles.step,
                index !== rewardSteps.length - 1 &&
                  styles.stepSpacing,
              ]}
              activeOpacity={0.7}
              onPress={() =>
                showDetails(step.title, step.details)
              }
              accessibilityRole="button"
              accessibilityLabel={`${step.title}. ${step.description}`}
            >
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>
                  {step.number}
                </Text>
              </View>

              <View style={styles.stepContent}>
                <Text style={styles.stepTitle}>
                  {step.title}
                </Text>

                <Text style={styles.stepDescription}>
                  {step.description}
                </Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={18}
                color="#AAAAAA"
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* INFORMATION NOTICE */}
        <View style={styles.notice}>
          <Ionicons
            name="information-circle-outline"
            size={19}
            color="#7C3AED"
          />

          <Text style={styles.noticeText}>
            VYNIX Coins used for gifts are separate from creator earnings.
            Reward conversion and payouts depend on VYNIX monetization rules.
          </Text>
        </View>

        <View style={styles.bottomSpace} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  scrollContent: {
    flexGrow: 1,
  },

  header: {
    height: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    backgroundColor: '#FFFFFF',
  },

  backButton: {
    width: 35,
    height: 40,
    justifyContent: 'center',
  },

  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111111',
  },

  headerRight: {
    width: 35,
  },

  intro: {
    paddingHorizontal: 20,
    paddingTop: 25,
    paddingBottom: 20,
  },

  title: {
    fontSize: 25,
    fontWeight: '800',
    color: '#111111',
  },

  subtitle: {
    fontSize: 14,
    lineHeight: 21,
    color: '#777777',
    marginTop: 8,
  },

  summaryCard: {
    marginHorizontal: 18,
    padding: 19,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
  },

  summaryIcon: {
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: '#FDF0F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 17,
  },

  summaryLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#EC4899',
    letterSpacing: 1,
  },

  summaryTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#111111',
    marginTop: 7,
  },

  summaryDescription: {
    fontSize: 13,
    lineHeight: 20,
    color: '#777777',
    marginTop: 7,
  },

  statusDivider: {
    height: 1,
    backgroundColor: '#EEEEEE',
    marginVertical: 17,
  },

  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  statusLabel: {
    fontSize: 13,
    color: '#777777',
  },

  statusValue: {
    fontSize: 12,
    fontWeight: '700',
    color: '#A65B16',
  },

  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#888888',
    letterSpacing: 0.8,
    marginHorizontal: 20,
    marginTop: 29,
    marginBottom: 12,
  },

  listCard: {
    marginHorizontal: 18,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
  },

  giftRow: {
    minHeight: 76,
    flexDirection: 'row',
    alignItems: 'center',
  },

  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },

  giftIcon: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: '#F7F7F7',
    alignItems: 'center',
    justifyContent: 'center',
  },

  giftContent: {
    flex: 1,
    marginLeft: 13,
    marginRight: 8,
  },

  giftTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#171717',
  },

  giftDescription: {
    fontSize: 12,
    color: '#888888',
    marginTop: 5,
    lineHeight: 17,
  },

  stepsCard: {
    marginHorizontal: 18,
    padding: 17,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
  },

  step: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 48,
  },

  stepSpacing: {
    marginBottom: 19,
  },

  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FCEAF3',
    alignItems: 'center',
    justifyContent: 'center',
  },

  stepNumberText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#EC4899',
  },

  stepContent: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
  },

  stepTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#171717',
  },

  stepDescription: {
    fontSize: 12,
    lineHeight: 18,
    color: '#888888',
    marginTop: 4,
  },

  notice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginHorizontal: 20,
    marginTop: 21,
  },

  noticeText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
    color: '#777777',
    marginLeft: 9,
  },

  bottomSpace: {
    height: 35,
  },
});