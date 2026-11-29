
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

type EarningsItem = {
  title: string;
  description: string;
  amount: string;
  icon: keyof typeof Ionicons.glyphMap;
  detail: string;
  howEarned: string;
  requirements: string;
};

const earningsSources: EarningsItem[] = [
  {
    title: 'Fan Tips',
    description: 'Coins received from fans on your videos',
    amount: 'KSh 0.00',
    icon: 'heart-outline',
    detail:
      'Fan Tips are support sent by viewers to creators through the coin tipping feature on eligible videos.',
    howEarned:
      'A viewer opens the coin tipping option on an eligible video and sends a tip. Eligible tips are recorded as creator earnings after the transaction is verified.',
    requirements:
      'Your account must meet VYNIX Fan Tips eligibility requirements and have Fan Tips activated. Tips must be successfully processed.',
  },
  {
    title: 'Live Gifts',
    description: 'Eligible gifts received during live sessions',
    amount: 'KSh 0.00',
    icon: 'gift-outline',
    detail:
      'Live Gifts are gifts viewers send to creators while watching their live sessions.',
    howEarned:
      'Viewers send eligible gifts during a live session. Verified gift activity is recorded in your creator earnings.',
    requirements:
      'Live gifting must be available to your account. Only eligible and verified gifts count toward earnings.',
  },
  {
    title: 'Other Rewards',
    description: 'Eligible VYNIX creator reward programmes',
    amount: 'KSh 0.00',
    icon: 'trophy-outline',
    detail:
      'Other Rewards represent eligible earnings from VYNIX creator reward programmes, where available.',
    howEarned:
      'Rewards are recorded when you participate in an eligible programme and satisfy its stated requirements.',
    requirements:
      'Programme availability, participation rules and reward conditions apply. Not every creator or activity qualifies.',
  },
];

const balanceDetails = {
  total: {
    title: 'Total Creator Earnings',
    description:
      'This is the combined value of your eligible creator earnings from Fan Tips, Live Gifts and other VYNIX reward programmes.',
    note:
      'Your total will update when verified earnings data is connected.',
  },
  available: {
    title: 'Available Earnings',
    description:
      'This represents eligible earnings that have completed the required checks and are available for payout.',
    note:
      'A displayed amount does not mean a withdrawal has been made.',
  },
  pending: {
    title: 'Pending Earnings',
    description:
      'Pending earnings are eligible transactions that are still awaiting verification or processing.',
    note:
      'Pending amounts are not yet available for withdrawal.',
  },
};

export default function EarningsScreen() {
  const router = useRouter();
  const [selectedItem, setSelectedItem] = useState<EarningsItem | null>(null);
  const [selectedInfo, setSelectedInfo] = useState<{
    title: string;
    description: string;
    note: string;
  } | null>(null);

  const closeDetails = () => {
    setSelectedItem(null);
    setSelectedInfo(null);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <StatusBar style="dark" />

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
          activeOpacity={0.7}
          accessibilityLabel="Go back"
        >
          <Ionicons name="arrow-back" size={24} color="#111111" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Earnings Overview</Text>

        <View style={styles.headerRight} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.intro}>
          <Text style={styles.title}>Creator earnings</Text>
          <Text style={styles.subtitle}>
            Understand where your earnings come from and how you earn on VYNIX.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.totalCard}
          activeOpacity={0.85}
          onPress={() => setSelectedInfo(balanceDetails.total)}
        >
          <View style={styles.totalTopRow}>
            <Text style={styles.totalLabel}>TOTAL CREATOR EARNINGS</Text>
            <Ionicons name="information-circle-outline" size={19} color="#888888" />
          </View>

          <Text style={styles.totalAmount}>KSh 0.00</Text>

          <View style={styles.totalFooter}>
            <Ionicons
              name="shield-checkmark-outline"
              size={16}
              color="#777777"
            />
            <Text style={styles.totalNote}>
              Earnings data will appear after secure account integration.
            </Text>
          </View>

          <Text style={styles.tapHint}>Tap to understand your total earnings</Text>
        </TouchableOpacity>

        <View style={styles.balanceGrid}>
          <TouchableOpacity
            style={styles.balanceCard}
            activeOpacity={0.8}
            onPress={() => setSelectedInfo(balanceDetails.available)}
          >
            <View style={styles.balanceTopRow}>
              <View style={styles.balanceIcon}>
                <Ionicons
                  name="checkmark-circle-outline"
                  size={21}
                  color="#218653"
                />
              </View>
              <Ionicons name="information-circle-outline" size={17} color="#AAAAAA" />
            </View>

            <Text style={styles.balanceLabel}>Available</Text>
            <Text style={styles.balanceAmount}>KSh 0.00</Text>
            <Text style={styles.cardHint}>Tap for details</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.balanceCard}
            activeOpacity={0.8}
            onPress={() => setSelectedInfo(balanceDetails.pending)}
          >
            <View style={styles.balanceTopRow}>
              <View style={styles.pendingIcon}>
                <Ionicons name="time-outline" size={21} color="#C18431" />
              </View>
              <Ionicons name="information-circle-outline" size={17} color="#AAAAAA" />
            </View>

            <Text style={styles.balanceLabel}>Pending</Text>
            <Text style={styles.balanceAmount}>KSh 0.00</Text>
            <Text style={styles.cardHint}>Tap for details</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>HOW YOU EARN ON VYNIX</Text>
          <Text style={styles.sectionSubtitle}>
            Your earnings are grouped by their source.
          </Text>
        </View>

        <View style={styles.breakdownCard}>
          {earningsSources.map((item, index) => (
            <TouchableOpacity
              key={item.title}
              style={[
                styles.sourceRow,
                index !== earningsSources.length - 1 && styles.rowBorder,
              ]}
              activeOpacity={0.75}
              onPress={() => setSelectedItem(item)}
            >
              <View style={styles.sourceIcon}>
                <Ionicons name={item.icon} size={22} color="#EC4899" />
              </View>

              <View style={styles.sourceContent}>
                <Text style={styles.sourceTitle}>{item.title}</Text>
                <Text style={styles.sourceDescription}>
                  {item.description}
                </Text>
              </View>

              <View style={styles.sourceRight}>
                <Text style={styles.sourceAmount}>{item.amount}</Text>
                <Ionicons name="chevron-forward" size={17} color="#AAAAAA" />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.withdrawalCard}
          activeOpacity={0.8}
          onPress={() => router.push('/withdrawals' as any)}
        >
          <View style={styles.withdrawalIcon}>
            <Ionicons name="card-outline" size={23} color="#EC4899" />
          </View>

          <View style={styles.withdrawalContent}>
            <Text style={styles.withdrawalTitle}>Withdrawal Management</Text>
            <Text style={styles.withdrawalDescription}>
              View payout information and withdrawal options.
            </Text>
          </View>

          <Ionicons name="chevron-forward" size={20} color="#EC4899" />
        </TouchableOpacity>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>RECENT EARNINGS</Text>
          <Text style={styles.sectionSubtitle}>
            A record of your eligible earnings transactions.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.emptyCard}
          activeOpacity={0.8}
          onPress={() =>
            setSelectedInfo({
              title: 'Your Earnings History',
              description:
                'This section will show individual eligible earnings transactions, including their source, amount, date and processing status.',
              note:
                'Your transaction history will become available when the secure earnings system is connected.',
            })
          }
        >
          <View style={styles.emptyIcon}>
            <Ionicons
              name="receipt-outline"
              size={27}
              color="#999999"
            />
          </View>

          <Text style={styles.emptyTitle}>No earnings yet</Text>

          <Text style={styles.emptyDescription}>
            Your eligible creator earnings and transaction history will appear here.
          </Text>

          <Text style={styles.emptyTap}>Tap to learn about earnings history</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.notice}
          activeOpacity={0.8}
          onPress={() =>
            setSelectedInfo({
              title: 'Coins and Creator Earnings',
              description:
                'VYNIX Coins and creator earnings are different. Coins are used within the VYNIX platform, while creator earnings represent eligible value recorded from supported monetization activities.',
              note:
                'Only eligible, verified transactions can be included in creator earnings.',
            })
          }
        >
          <Ionicons
            name="shield-checkmark-outline"
            size={20}
            color="#7C3AED"
          />
          <View style={styles.noticeContent}>
            <Text style={styles.noticeTitle}>Your earnings explained</Text>
            <Text style={styles.noticeText}>
              Creator earnings are separate from VYNIX Coins and your general
              Wallet Balance. Tap to understand the difference.
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={17} color="#999999" />
        </TouchableOpacity>
      </ScrollView>

      <Modal
        visible={selectedItem !== null || selectedInfo !== null}
        transparent
        animationType="fade"
        onRequestClose={closeDetails}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHandle} />

            <View style={styles.modalHeader}>
              <View style={styles.modalIcon}>
                <Ionicons
                  name={selectedItem?.icon ?? 'information-circle-outline'}
                  size={25}
                  color="#EC4899"
                />
              </View>

              <TouchableOpacity
                onPress={closeDetails}
                style={styles.closeButton}
                activeOpacity={0.7}
              >
                <Ionicons name="close" size={23} color="#555555" />
              </TouchableOpacity>
            </View>

            <Text style={styles.modalTitle}>
              {selectedItem?.title ?? selectedInfo?.title}
            </Text>

            {selectedItem ? (
              <>
                <Text style={styles.modalDescription}>
                  {selectedItem.detail}
                </Text>

                <View style={styles.detailSection}>
                  <Text style={styles.detailHeading}>HOW YOU EARN</Text>
                  <Text style={styles.detailText}>
                    {selectedItem.howEarned}
                  </Text>
                </View>

                <View style={styles.detailSection}>
                  <Text style={styles.detailHeading}>REQUIREMENTS</Text>
                  <Text style={styles.detailText}>
                    {selectedItem.requirements}
                  </Text>
                </View>

                <View style={styles.modalAmountRow}>
                  <Text style={styles.modalAmountLabel}>Current displayed amount</Text>
                  <Text style={styles.modalAmount}>{selectedItem.amount}</Text>
                </View>
              </>
            ) : (
              <>
                <Text style={styles.modalDescription}>
                  {selectedInfo?.description}
                </Text>

                <View style={styles.detailSection}>
                  <Text style={styles.detailHeading}>IMPORTANT INFORMATION</Text>
                  <Text style={styles.detailText}>
                    {selectedInfo?.note}
                  </Text>
                </View>
              </>
            )}

            <TouchableOpacity
              style={styles.doneButton}
              onPress={closeDetails}
              activeOpacity={0.85}
            >
              <Text style={styles.doneButtonText}>Got it</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    paddingBottom: 28,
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
  totalCard: {
    marginHorizontal: 18,
    padding: 21,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    backgroundColor: '#FFFFFF',
  },
  totalTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  totalLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#888888',
    letterSpacing: 0.8,
  },
  totalAmount: {
    fontSize: 32,
    fontWeight: '800',
    color: '#111111',
    marginTop: 12,
  },
  totalFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 13,
  },
  totalNote: {
    flex: 1,
    fontSize: 12,
    lineHeight: 17,
    color: '#888888',
    marginLeft: 7,
  },
  tapHint: {
    fontSize: 11,
    color: '#EC4899',
    marginTop: 13,
    fontWeight: '600',
  },
  balanceGrid: {
    flexDirection: 'row',
    marginHorizontal: 18,
    marginTop: 13,
    gap: 12,
  },
  balanceCard: {
    flex: 1,
    minHeight: 132,
    padding: 15,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 13,
    backgroundColor: '#FFFFFF',
  },
  balanceTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  balanceIcon: {
    width: 34,
    height: 34,
    borderRadius: 9,
    backgroundColor: '#EAF7EF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pendingIcon: {
    width: 34,
    height: 34,
    borderRadius: 9,
    backgroundColor: '#FFF5E9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  balanceLabel: {
    fontSize: 12,
    color: '#888888',
    marginTop: 11,
  },
  balanceAmount: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111111',
    marginTop: 5,
  },
  cardHint: {
    fontSize: 10,
    color: '#EC4899',
    marginTop: 7,
  },
  sectionHeading: {
    marginHorizontal: 20,
    marginTop: 29,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#888888',
    letterSpacing: 0.8,
  },
  sectionSubtitle: {
    fontSize: 12,
    color: '#999999',
    marginTop: 5,
  },
  breakdownCard: {
    marginHorizontal: 18,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
  },
  sourceRow: {
    minHeight: 79,
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  sourceIcon: {
    width: 41,
    height: 41,
    borderRadius: 11,
    backgroundColor: '#FDF0F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sourceContent: {
    flex: 1,
    marginLeft: 12,
    marginRight: 5,
  },
  sourceTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#171717',
  },
  sourceDescription: {
    fontSize: 11,
    lineHeight: 16,
    color: '#888888',
    marginTop: 5,
  },
  sourceRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  sourceAmount: {
    fontSize: 12,
    fontWeight: '700',
    color: '#171717',
  },
  withdrawalCard: {
    marginHorizontal: 18,
    marginTop: 17,
    padding: 15,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  withdrawalIcon: {
    width: 43,
    height: 43,
    borderRadius: 11,
    backgroundColor: '#FDF0F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  withdrawalContent: {
    flex: 1,
    marginLeft: 12,
    marginRight: 5,
  },
  withdrawalTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#171717',
  },
  withdrawalDescription: {
    fontSize: 11,
    lineHeight: 16,
    color: '#888888',
    marginTop: 5,
  },
  emptyCard: {
    marginHorizontal: 18,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
  },
  emptyIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#222222',
    marginTop: 13,
  },
  emptyDescription: {
    fontSize: 12,
    lineHeight: 19,
    color: '#888888',
    textAlign: 'center',
    marginTop: 6,
  },
  emptyTap: {
    fontSize: 11,
    fontWeight: '600',
    color: '#EC4899',
    marginTop: 12,
  },
  notice: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 21,
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#FAF8FF',
  },
  noticeContent: {
    flex: 1,
    marginHorizontal: 10,
  },
  noticeTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#333333',
  },
  noticeText: {
    fontSize: 11,
    lineHeight: 17,
    color: '#777777',
    marginTop: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 22,
  },
  modalCard: {
    width: '100%',
    maxWidth: 440,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 22,
  },
  modalHandle: {
    width: 38,
    height: 4,
    borderRadius: 5,
    backgroundColor: '#E5E5E5',
    alignSelf: 'center',
    marginBottom: 19,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalIcon: {
    width: 47,
    height: 47,
    borderRadius: 13,
    backgroundColor: '#FDF0F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButton: {
    width: 35,
    height: 35,
    borderRadius: 18,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: '#151515',
    marginTop: 17,
  },
  modalDescription: {
    fontSize: 13,
    lineHeight: 20,
    color: '#666666',
    marginTop: 9,
  },
  detailSection: {
    marginTop: 20,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
  },
  detailHeading: {
    fontSize: 11,
    fontWeight: '800',
    color: '#EC4899',
    letterSpacing: 0.7,
    marginBottom: 8,
  },
  detailText: {
    fontSize: 13,
    lineHeight: 20,
    color: '#555555',
  },
  modalAmountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    padding: 13,
    borderRadius: 11,
    backgroundColor: '#F8F8F8',
  },
  modalAmountLabel: {
    fontSize: 11,
    color: '#777777',
    flex: 1,
  },
  modalAmount: {
    fontSize: 14,
    fontWeight: '800',
    color: '#171717',
  },
  doneButton: {
    height: 49,
    borderRadius: 12,
    backgroundColor: '#EC4899',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 22,
  },
  doneButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
});