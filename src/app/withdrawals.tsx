
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Alert,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

type DetailInfo = {
  title: string;
  description: string;
  note: string;
};

export default function WithdrawalsScreen() {
  const router = useRouter();

  const [amount, setAmount] = useState('');
  const [account, setAccount] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [selectedInfo, setSelectedInfo] = useState<DetailInfo | null>(null);

  const openDetails = (
    title: string,
    description: string,
    note: string,
  ) => {
    setSelectedInfo({ title, description, note });
  };

  const closeDetails = () => {
    setSelectedInfo(null);
  };

  const formattedAmount = Number(amount).toLocaleString('en-KE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const handleWithdrawal = () => {
    const withdrawalAmount = Number(amount);

    if (
      !amount.trim() ||
      !Number.isFinite(withdrawalAmount) ||
      withdrawalAmount <= 0
    ) {
      Alert.alert(
        'Invalid amount',
        'Enter a valid withdrawal amount greater than zero.',
      );
      return;
    }

    if (!/^[17]\d{8}$/.test(account)) {
      Alert.alert(
        'Invalid M-Pesa number',
        'Enter a valid Kenyan mobile number containing 9 digits after +254.',
      );
      return;
    }

    setShowConfirmation(true);
  };

  const handleConfirm = () => {
    Alert.alert(
      'Payout not yet available',
      'Your withdrawal details have only been reviewed. Secure VYNIX payment integration is still required. No withdrawal request or money transfer has been processed.',
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <StatusBar style="dark" />

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => {
            if (showConfirmation) {
              setShowConfirmation(false);
            } else {
              router.back();
            }
          }}
          style={styles.backButton}
          activeOpacity={0.7}
          accessibilityLabel="Go back"
        >
          <Ionicons name="arrow-back" size={24} color="#111111" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          {showConfirmation ? 'Review withdrawal' : 'Withdrawals'}
        </Text>

        <View style={styles.headerRight} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >
        {!showConfirmation ? (
          <>
            <View style={styles.intro}>
              <Text style={styles.title}>Manage withdrawals</Text>
              <Text style={styles.subtitle}>
                Review your payout information and prepare your creator
                earnings withdrawal.
              </Text>
            </View>

            <TouchableOpacity
              style={styles.balanceCard}
              activeOpacity={0.85}
              onPress={() =>
                openDetails(
                  'Available to Withdraw',
                  'This amount represents creator earnings that have completed the required checks and are eligible for payout.',
                  'Your displayed KSh 0.00 is a placeholder until the secure earnings and wallet systems are connected. No live balance is currently being retrieved.',
                )
              }
            >
              <View style={styles.balanceTopRow}>
                <Text style={styles.balanceLabel}>
                  AVAILABLE TO WITHDRAW
                </Text>
                <Ionicons
                  name="information-circle-outline"
                  size={19}
                  color="#888888"
                />
              </View>

              <Text style={styles.balanceAmount}>KSh 0.00</Text>

              <View style={styles.balanceFooter}>
                <Ionicons
                  name="shield-checkmark-outline"
                  size={15}
                  color="#777777"
                />
                <Text style={styles.balanceNote}>
                  Your eligible creator payout balance
                </Text>
              </View>

              <Text style={styles.tapHint}>
                Tap to understand your available balance
              </Text>
            </TouchableOpacity>

            <View style={styles.sectionHeading}>
              <Text style={styles.sectionTitle}>PAYOUT METHOD</Text>
              <Text style={styles.sectionSubtitle}>
                Choose how you would like to receive eligible earnings.
              </Text>
            </View>

            <TouchableOpacity
              style={styles.methodsCard}
              activeOpacity={0.8}
              onPress={() =>
                openDetails(
                  'M-Pesa',
                  'M-Pesa is the mobile money payout method displayed for Kenyan creators.',
                  'Payout processing, account verification and payment availability will require the VYNIX payment integration. The method is displayed here as a planned payout option.',
                )
              }
            >
              <View style={styles.methodRow}>
                <View style={styles.mpesaIcon}>
                  <Ionicons
                    name="phone-portrait-outline"
                    size={23}
                    color="#16834A"
                  />
                </View>

                <View style={styles.methodContent}>
                  <Text style={styles.methodTitle}>M-Pesa</Text>
                  <Text style={styles.methodDescription}>
                    Mobile money payout for Kenya
                  </Text>
                  <Text style={styles.recommended}>
                    KENYA PAYOUT OPTION
                  </Text>
                </View>

                <View style={styles.methodRight}>
                  <Ionicons
                    name="checkmark-circle"
                    size={21}
                    color="#EC4899"
                  />
                  <Ionicons
                    name="information-circle-outline"
                    size={17}
                    color="#AAAAAA"
                  />
                </View>
              </View>
            </TouchableOpacity>

            <View style={styles.sectionHeading}>
              <Text style={styles.sectionTitle}>WITHDRAWAL DETAILS</Text>
              <Text style={styles.sectionSubtitle}>
                Enter the amount and mobile number for your payout review.
              </Text>
            </View>

            <View style={styles.formCard}>
              <Text style={styles.inputLabel}>
                Withdrawal amount (KES)
              </Text>

              <View style={styles.inputContainer}>
                <Text style={styles.currency}>KSh</Text>

                <TextInput
                  style={styles.input}
                  placeholder="Enter amount"
                  placeholderTextColor="#AAAAAA"
                  keyboardType="decimal-pad"
                  value={amount}
                  onChangeText={(value) => {
                    const cleaned = value.replace(/[^0-9.]/g, '');
                    const parts = cleaned.split('.');
                    const formatted =
                      parts.length > 2
                        ? `${parts[0]}.${parts.slice(1).join('')}`
                        : cleaned;

                    setAmount(formatted);
                  }}
                  accessibilityLabel="Withdrawal amount in Kenyan shillings"
                />
              </View>

              <Text style={styles.inputLabel}>
                M-Pesa phone number
              </Text>

              <View style={styles.inputContainer}>
                <Text style={styles.countryCode}>+254</Text>

                <View style={styles.phoneDivider} />

                <TextInput
                  style={styles.phoneInput}
                  placeholder="7XX XXX XXX"
                  placeholderTextColor="#AAAAAA"
                  keyboardType="number-pad"
                  maxLength={9}
                  value={account}
                  onChangeText={(value) =>
                    setAccount(value.replace(/\D/g, '').slice(0, 9))
                  }
                  accessibilityLabel="Kenyan M-Pesa mobile number"
                />
              </View>

              <Text style={styles.helperText}>
                Enter your 9-digit Kenyan mobile number without the country code.
              </Text>

              <TouchableOpacity
                style={styles.feeNotice}
                activeOpacity={0.75}
                onPress={() =>
                  openDetails(
                    'Fees and Processing Time',
                    'Withdrawal fees and processing times depend on the payout service and applicable payment arrangements.',
                    'VYNIX has not yet connected its payout provider. Actual fees, limits and estimated payment times will be shown when that integration is available. No fee is being calculated or charged on this screen.',
                  )
                }
              >
                <Ionicons
                  name="information-circle-outline"
                  size={19}
                  color="#777777"
                />

                <View style={styles.feeContent}>
                  <Text style={styles.feeTitle}>
                    Fees and processing information
                  </Text>
                  <Text style={styles.feeText}>
                    Tap to learn about withdrawal limits, fees and timelines.
                  </Text>
                </View>

                <Ionicons
                  name="chevron-forward"
                  size={17}
                  color="#999999"
                />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.withdrawButton}
                activeOpacity={0.85}
                onPress={handleWithdrawal}
              >
                <Text style={styles.withdrawButtonText}>
                  Continue to Withdrawal
                </Text>
                <Ionicons
                  name="arrow-forward"
                  size={18}
                  color="#FFFFFF"
                />
              </TouchableOpacity>
            </View>

            <View style={styles.sectionHeading}>
              <Text style={styles.sectionTitle}>WITHDRAWAL HISTORY</Text>
              <Text style={styles.sectionSubtitle}>
                Keep track of your payout activity.
              </Text>
            </View>

            <TouchableOpacity
              style={styles.emptyCard}
              activeOpacity={0.8}
              onPress={() =>
                openDetails(
                  'Withdrawal History',
                  'Your withdrawal history will show the details of submitted payout requests.',
                  'A connected withdrawal system will provide transaction dates, amounts, payment methods and statuses. There are no real withdrawal records available yet.',
                )
              }
            >
              <View style={styles.emptyIcon}>
                <Ionicons
                  name="receipt-outline"
                  size={27}
                  color="#999999"
                />
              </View>

              <Text style={styles.emptyTitle}>No withdrawals yet</Text>

              <Text style={styles.emptyDescription}>
                Your withdrawal requests and payment statuses will appear here.
              </Text>

              <Text style={styles.emptyTap}>
                Tap to learn about withdrawal history
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.securityNotice}
              activeOpacity={0.8}
              onPress={() =>
                openDetails(
                  'Secure Payouts',
                  'Your payout information should be protected through secure account verification and payment processing.',
                  'A real payout system will require secure backend integration, verification procedures and payment-provider support. This screen does not currently store or submit payout requests.',
                )
              }
            >
              <Ionicons
                name="shield-checkmark-outline"
                size={21}
                color="#7C3AED"
              />

              <View style={styles.securityContent}>
                <Text style={styles.securityTitle}>
                  Your payout security
                </Text>
                <Text style={styles.securityText}>
                  Learn how payout verification and payment protection will work.
                </Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={17}
                color="#999999"
              />
            </TouchableOpacity>
          </>
        ) : (
          <>
            <View style={styles.intro}>
              <Text style={styles.title}>Confirm your details</Text>
              <Text style={styles.subtitle}>
                Review your withdrawal information before proceeding.
              </Text>
            </View>

            <View style={styles.reviewAmountCard}>
              <Text style={styles.balanceLabel}>
                WITHDRAWAL AMOUNT
              </Text>
              <Text style={styles.reviewAmount}>
                KSh {formattedAmount}
              </Text>
              <Text style={styles.reviewCurrency}>
                Kenyan Shillings
              </Text>
            </View>

            <View style={styles.sectionHeading}>
              <Text style={styles.sectionTitle}>PAYOUT SUMMARY</Text>
            </View>

            <View style={styles.reviewCard}>
              <View style={styles.reviewRow}>
                <View style={styles.reviewIcon}>
                  <Ionicons
                    name="phone-portrait-outline"
                    size={20}
                    color="#16834A"
                  />
                </View>
                <View style={styles.reviewContent}>
                  <Text style={styles.inputLabel}>PAYMENT METHOD</Text>
                  <Text style={styles.reviewValue}>M-Pesa</Text>
                </View>
              </View>

              <View style={styles.summaryDivider} />

              <View style={styles.reviewRow}>
                <View style={styles.reviewIcon}>
                  <Ionicons
                    name="call-outline"
                    size={20}
                    color="#EC4899"
                  />
                </View>
                <View style={styles.reviewContent}>
                  <Text style={styles.inputLabel}>RECIPIENT NUMBER</Text>
                  <Text style={styles.reviewValue}>+254{account}</Text>
                </View>
              </View>

              <View style={styles.summaryDivider} />

              <TouchableOpacity
                style={styles.reviewRow}
                activeOpacity={0.75}
                onPress={() =>
                  openDetails(
                    'Processing Fee',
                    'A payment provider may charge a fee for processing a payout.',
                    'The actual fee has not been calculated because payment integration is not yet connected. No fee is being deducted.',
                  )
                }
              >
                <View style={styles.reviewIcon}>
                  <Ionicons
                    name="receipt-outline"
                    size={20}
                    color="#777777"
                  />
                </View>
                <View style={styles.reviewContent}>
                  <Text style={styles.inputLabel}>PROCESSING FEE</Text>
                  <Text style={styles.reviewValue}>
                    To be confirmed
                  </Text>
                </View>
                <Ionicons
                  name="information-circle-outline"
                  size={18}
                  color="#999999"
                />
              </TouchableOpacity>

              <View style={styles.summaryDivider} />

              <TouchableOpacity
                style={styles.reviewRow}
                activeOpacity={0.75}
                onPress={() =>
                  openDetails(
                    'Final Payout',
                    'The final payout amount is the withdrawal amount after any applicable processing fees.',
                    'The final amount cannot be calculated until the actual payment provider and fee structure are connected.',
                  )
                }
              >
                <View style={styles.reviewIcon}>
                  <Ionicons
                    name="wallet-outline"
                    size={20}
                    color="#C18431"
                  />
                </View>
                <View style={styles.reviewContent}>
                  <Text style={styles.inputLabel}>FINAL PAYOUT</Text>
                  <Text style={styles.reviewValue}>
                    To be confirmed
                  </Text>
                </View>
                <Ionicons
                  name="information-circle-outline"
                  size={18}
                  color="#999999"
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.securityNotice}
              activeOpacity={0.8}
              onPress={() =>
                openDetails(
                  'Secure Withdrawal Review',
                  'This screen lets you review the details you entered before any real payout system is connected.',
                  'No money is transferred, no balance is deducted and no withdrawal request is submitted by this preview.',
                )
              }
            >
              <Ionicons
                name="shield-checkmark-outline"
                size={21}
                color="#7C3AED"
              />
              <View style={styles.securityContent}>
                <Text style={styles.securityTitle}>
                  Secure withdrawal review
                </Text>
                <Text style={styles.securityText}>
                  Your details are displayed for review only. Payment
                  integration is still required before a real payout.
                </Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={17}
                color="#999999"
              />
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.75}
              onPress={() => setShowConfirmation(false)}
              style={styles.editButton}
            >
              <Ionicons
                name="create-outline"
                size={17}
                color="#EC4899"
              />
              <Text style={styles.editButtonText}>Edit Details</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.withdrawButton}
              activeOpacity={0.85}
              onPress={handleConfirm}
            >
              <Text style={styles.withdrawButtonText}>
                Confirm withdrawal
              </Text>
              <Ionicons
                name="arrow-forward"
                size={18}
                color="#FFFFFF"
              />
            </TouchableOpacity>
          </>
        )}

        <View style={styles.bottomSpace} />
      </ScrollView>

      <Modal
        visible={selectedInfo !== null}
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
                  name="information-circle-outline"
                  size={25}
                  color="#EC4899"
                />
              </View>

              <TouchableOpacity
                onPress={closeDetails}
                style={styles.closeButton}
                activeOpacity={0.7}
                accessibilityLabel="Close details"
              >
                <Ionicons name="close" size={23} color="#555555" />
              </TouchableOpacity>
            </View>

            <Text style={styles.modalTitle}>
              {selectedInfo?.title}
            </Text>

            <Text style={styles.modalDescription}>
              {selectedInfo?.description}
            </Text>

            <View style={styles.modalDetail}>
              <Text style={styles.modalDetailTitle}>
                IMPORTANT INFORMATION
              </Text>
              <Text style={styles.modalDetailText}>
                {selectedInfo?.note}
              </Text>
            </View>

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
    paddingBottom: 25,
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
  balanceCard: {
    marginHorizontal: 18,
    padding: 21,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 15,
    backgroundColor: '#FFFFFF',
  },
  balanceTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  balanceLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#888888',
    letterSpacing: 0.8,
  },
  balanceAmount: {
    fontSize: 32,
    fontWeight: '800',
    color: '#111111',
    marginTop: 12,
  },
  balanceFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 9,
  },
  balanceNote: {
    fontSize: 12,
    color: '#888888',
    marginLeft: 7,
  },
  tapHint: {
    fontSize: 11,
    fontWeight: '600',
    color: '#EC4899',
    marginTop: 14,
  },
  sectionHeading: {
    marginHorizontal: 20,
    marginTop: 28,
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
    lineHeight: 18,
    color: '#999999',
    marginTop: 5,
  },
  methodsCard: {
    marginHorizontal: 18,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
  },
  methodRow: {
    minHeight: 88,
    flexDirection: 'row',
    alignItems: 'center',
  },
  mpesaIcon: {
    width: 43,
    height: 43,
    borderRadius: 11,
    backgroundColor: '#EAF7EF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  methodContent: {
    flex: 1,
    marginLeft: 13,
    marginRight: 8,
  },
  methodTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#171717',
  },
  methodDescription: {
    fontSize: 11,
    lineHeight: 16,
    color: '#888888',
    marginTop: 5,
  },
  recommended: {
    fontSize: 9,
    fontWeight: '700',
    color: '#16834A',
    marginTop: 6,
    letterSpacing: 0.4,
  },
  methodRight: {
    alignItems: 'center',
    gap: 9,
  },
  formCard: {
    marginHorizontal: 18,
    padding: 17,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#333333',
    marginBottom: 9,
  },
  inputContainer: {
    minHeight: 49,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E6E6E6',
    borderRadius: 10,
    paddingHorizontal: 13,
    marginBottom: 19,
  },
  currency: {
    fontSize: 13,
    fontWeight: '700',
    color: '#555555',
    marginRight: 9,
  },
  countryCode: {
    fontSize: 14,
    fontWeight: '700',
    color: '#222222',
  },
  phoneDivider: {
    width: 1,
    height: 23,
    backgroundColor: '#E6E6E6',
    marginHorizontal: 12,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: '#171717',
    paddingVertical: 12,
    marginLeft: 8,
  },
  phoneInput: {
    flex: 1,
    fontSize: 14,
    color: '#171717',
    paddingVertical: 12,
  },
  helperText: {
    fontSize: 11,
    lineHeight: 16,
    color: '#888888',
    marginTop: -12,
    marginBottom: 18,
  },
  feeNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
    paddingHorizontal: 12,
    backgroundColor: '#F8F8F8',
    borderRadius: 10,
    marginBottom: 18,
  },
  feeContent: {
    flex: 1,
    marginHorizontal: 9,
  },
  feeTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#444444',
  },
  feeText: {
    fontSize: 11,
    lineHeight: 16,
    color: '#888888',
    marginTop: 4,
  },
  withdrawButton: {
    minHeight: 49,
    borderRadius: 10,
    backgroundColor: '#EC4899',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  withdrawButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
    marginRight: 9,
  },
  emptyCard: {
    marginHorizontal: 18,
    padding: 23,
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
  securityNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginTop: 22,
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#FAF8FF',
  },
  securityContent: {
    flex: 1,
    marginHorizontal: 10,
  },
  securityTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#333333',
  },
  securityText: {
    fontSize: 11,
    lineHeight: 17,
    color: '#777777',
    marginTop: 4,
  },
  reviewAmountCard: {
    marginHorizontal: 18,
    padding: 22,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 15,
    backgroundColor: '#FFFFFF',
  },
  reviewAmount: {
    fontSize: 32,
    fontWeight: '800',
    color: '#111111',
    marginTop: 12,
  },
  reviewCurrency: {
    fontSize: 12,
    color: '#888888',
    marginTop: 5,
  },
  reviewCard: {
    marginHorizontal: 18,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
  },
  reviewRow: {
    minHeight: 72,
    flexDirection: 'row',
    alignItems: 'center',
  },
  reviewIcon: {
    width: 39,
    height: 39,
    borderRadius: 10,
    backgroundColor: '#F7F7F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  reviewContent: {
    flex: 1,
    marginLeft: 12,
  },
  reviewValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#222222',
    marginTop: 2,
  },
  summaryDivider: {
    height: 1,
    backgroundColor: '#EEEEEE',
  },
  editButton: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    marginBottom: 10,
  },
  editButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#EC4899',
    marginLeft: 7,
  },
  bottomSpace: {
    height: 30,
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
  modalDetail: {
    marginTop: 20,
    padding: 14,
    borderRadius: 12,
    backgroundColor: '#F8F8F8',
  },
  modalDetailTitle: {
    fontSize: 11,
    fontWeight: '800',
    color: '#EC4899',
    letterSpacing: 0.7,
    marginBottom: 8,
  },
  modalDetailText: {
    fontSize: 12,
    lineHeight: 19,
    color: '#555555',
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