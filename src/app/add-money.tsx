import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  StatusBar,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AddMoneyScreen() {
  const router = useRouter();

  const [amount, setAmount] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [showReview, setShowReview] = useState(false);

  const handleContinue = () => {
    const depositAmount = Number(amount);

    if (
      !amount.trim() ||
      !Number.isSafeInteger(depositAmount) ||
      depositAmount <= 0
    ) {
      Alert.alert(
        'Invalid amount',
        'Enter a valid whole-number amount in Kenyan Shillings.',
      );
      return;
    }

    if (!/^[17]\d{8}$/.test(phoneNumber)) {
      Alert.alert(
        'Invalid M-Pesa number',
        'Enter a valid Kenyan mobile number containing 9 digits after +254.',
      );
      return;
    }

    setShowReview(true);
  };

  const handlePayment = () => {
    Alert.alert(
      'Deposits not yet available',
      'Secure M-Pesa integration is still required. No payment request has been sent and no money has been received.',
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => {
            if (showReview) {
              setShowReview(false);
            } else {
              router.back();
            }
          }}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color="#111111" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          {showReview ? 'Review deposit' : 'Add money'}
        </Text>

        <View style={styles.headerRight} />
      </View>

      <KeyboardAvoidingView
        style={styles.content}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.intro}>
            <Text style={styles.title}>
              {showReview ? 'Confirm your details' : 'Fund your wallet'}
            </Text>

            <Text style={styles.subtitle}>
              {showReview
                ? 'Review your deposit information before proceeding.'
                : 'Add funds to your VYNIX Wallet using M-Pesa.'}
            </Text>
          </View>

          <View style={styles.methodCard}>
            <View style={styles.mpesaIcon}>
              <Ionicons
                name="phone-portrait-outline"
                size={24}
                color="#16834A"
              />
            </View>

            <View style={styles.methodContent}>
              <Text style={styles.methodTitle}>M-Pesa</Text>
              <Text style={styles.methodSubtitle}>
                Kenya mobile payments
              </Text>
            </View>

            <View style={styles.primaryBadge}>
              <Text style={styles.primaryBadgeText}>Primary</Text>
            </View>
          </View>

          {!showReview ? (
            <View style={styles.formCard}>
              <Text style={styles.inputLabel}>DEPOSIT AMOUNT</Text>

              <View style={styles.inputContainer}>
                <Text style={styles.currency}>KSh</Text>

                <TextInput
                  style={styles.amountInput}
                  placeholder="Enter amount"
                  placeholderTextColor="#AAAAAA"
                  keyboardType="number-pad"
                  value={amount}
                  onChangeText={(value) =>
                    setAmount(value.replace(/\D/g, ''))
                  }
                  maxLength={12}
                />
              </View>

              <Text style={styles.inputLabel}>M-PESA PHONE NUMBER</Text>

              <View style={styles.inputContainer}>
                <Text style={styles.countryCode}>+254</Text>

                <View style={styles.phoneDivider} />

                <TextInput
                  style={styles.phoneInput}
                  placeholder="7XX XXX XXX"
                  placeholderTextColor="#AAAAAA"
                  keyboardType="number-pad"
                  maxLength={9}
                  value={phoneNumber}
                  onChangeText={(value) =>
                    setPhoneNumber(
                      value.replace(/\D/g, '').slice(0, 9),
                    )
                  }
                />
              </View>

              <Text style={styles.helperText}>
                Enter the Kenyan M-Pesa number that will be used for payment.
              </Text>

              <TouchableOpacity
                style={styles.primaryButton}
                activeOpacity={0.8}
                onPress={handleContinue}
              >
                <Text style={styles.primaryButtonText}>
                  Review deposit
                </Text>

                <Ionicons
                  name="arrow-forward"
                  size={18}
                  color="#FFFFFF"
                />
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.formCard}>
              <Text style={styles.inputLabel}>DEPOSIT AMOUNT</Text>

              <Text style={styles.summaryAmount}>
                KSh {Number(amount).toLocaleString('en-KE')}
              </Text>

              <View style={styles.divider} />

              <Text style={styles.inputLabel}>PAYMENT METHOD</Text>
              <Text style={styles.summaryValue}>M-Pesa</Text>

              <View style={styles.divider} />

              <Text style={styles.inputLabel}>PHONE NUMBER</Text>
              <Text style={styles.summaryValue}>
                +254{phoneNumber}
              </Text>

              <View style={styles.divider} />

              <Text style={styles.inputLabel}>PAYMENT STATUS</Text>
              <Text style={styles.pendingText}>
                Awaiting secure payment integration
              </Text>

              <TouchableOpacity
                style={styles.editButton}
                activeOpacity={0.7}
                onPress={() => setShowReview(false)}
              >
                <Text style={styles.editButtonText}>Edit details</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.primaryButton}
                activeOpacity={0.8}
                onPress={handlePayment}
              >
                <Text style={styles.primaryButtonText}>
                  Continue to M-Pesa
                </Text>

                <Ionicons
                  name="arrow-forward"
                  size={18}
                  color="#FFFFFF"
                />
              </TouchableOpacity>
            </View>
          )}

          <View style={styles.securityNotice}>
            <Ionicons
              name="shield-checkmark-outline"
              size={21}
              color="#EC4899"
            />

            <View style={styles.securityContent}>
              <Text style={styles.securityTitle}>
                Secure wallet deposits
              </Text>

              <Text style={styles.securityText}>
                Payment requests and deposit confirmations will be
                handled through a secure VYNIX backend. Never share
                your M-Pesa PIN with anyone.
              </Text>
            </View>
          </View>

          <View style={styles.bottomSpace} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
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
    width: 35,
    height: 40,
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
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
  methodCard: {
    minHeight: 82,
    marginHorizontal: 18,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 13,
  },
  mpesaIcon: {
    width: 44,
    height: 44,
    borderRadius: 11,
    backgroundColor: '#EAF7EF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  methodContent: {
    flex: 1,
    marginLeft: 13,
  },
  methodTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#171717',
  },
  methodSubtitle: {
    fontSize: 12,
    color: '#888888',
    marginTop: 5,
  },
  primaryBadge: {
    backgroundColor: '#FCE7F3',
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 20,
  },
  primaryBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#EC4899',
  },
  formCard: {
    marginHorizontal: 18,
    marginTop: 22,
    padding: 17,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 14,
  },
  inputLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#777777',
    letterSpacing: 0.7,
    marginBottom: 10,
  },
  inputContainer: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E6E6E6',
    borderRadius: 9,
    paddingHorizontal: 13,
    marginBottom: 21,
  },
  currency: {
    fontSize: 14,
    fontWeight: '700',
    color: '#555555',
    marginRight: 10,
  },
  amountInput: {
    flex: 1,
    fontSize: 15,
    color: '#171717',
    paddingVertical: 12,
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
  phoneInput: {
    flex: 1,
    fontSize: 14,
    color: '#171717',
    paddingVertical: 12,
  },
  helperText: {
    fontSize: 11,
    lineHeight: 17,
    color: '#888888',
    marginTop: -12,
    marginBottom: 20,
  },
  primaryButton: {
    minHeight: 49,
    borderRadius: 9,
    backgroundColor: '#EC4899',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
    marginRight: 9,
  },
  summaryAmount: {
    fontSize: 29,
    fontWeight: '800',
    color: '#111111',
    marginBottom: 5,
  },
  divider: {
    height: 1,
    backgroundColor: '#EEEEEE',
    marginVertical: 17,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    marginTop: 2,
  },
  pendingText: {
    fontSize: 12,
    lineHeight: 18,
    color: '#777777',
  },
  editButton: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 45,
    marginTop: 12,
  },
  editButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#EC4899',
  },
  securityNotice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginHorizontal: 20,
    marginTop: 23,
  },
  securityContent: {
    flex: 1,
    marginLeft: 10,
  },
  securityTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#222222',
  },
  securityText: {
    fontSize: 12,
    lineHeight: 18,
    color: '#777777',
    marginTop: 5,
  },
  bottomSpace: {
    height: 30,
  },
});
