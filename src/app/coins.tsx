
import React, { useState } from 'react';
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
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

const PINK = '#EC4899';
const BLACK = '#111111';
const GREY = '#888888';

// VYNIX signature metallic coin
function VynixCoin({ size = 48 }: { size?: number }) {
  const border = Math.max(1, size * 0.045);

  return (
    <View
      style={[
        styles.coinOuter,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          borderWidth: border,
        },
      ]}
    >
      <View
        style={[
          styles.coinInner,
          {
            borderRadius: size / 2,
            borderWidth: Math.max(1, size * 0.025),
          },
        ]}
      >
        <View style={styles.coinHighlight} />
        <Text
          style={[
            styles.coinLetter,
            {
              fontSize: size * 0.53,
              lineHeight: size * 0.66,
            },
          ]}
        >
          V
        </Text>
      </View>
    </View>
  );
}

const coinPackages = [
  { id: '1', coins: '100', price: 'KSh 100', popular: false },
  { id: '2', coins: '500', price: 'KSh 450', popular: true },
  { id: '3', coins: '1,000', price: 'KSh 850', popular: false },
  { id: '4', coins: '2,500', price: 'KSh 2,000', popular: false },
  { id: '5', coins: '5,000', price: 'KSh 3,800', popular: false },
  { id: '6', coins: '10,000', price: 'KSh 7,000', popular: false },
];

export default function CoinsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [selectedPackage, setSelectedPackage] = useState('2');
  const [selectedPayment, setSelectedPayment] = useState('mpesa');

  const selected = coinPackages.find(
    (item) => item.id === selectedPackage
  );

  const handlePurchase = () => {
    if (!selected) return;

    if (selectedPayment === 'mpesa') {
      Alert.alert(
        'VYNIX M-Pesa Payment',
        `Package: ${selected.coins} VYNIX Coins\nAmount: ${selected.price}\nPayment method: M-Pesa\n\nSecure payment will be available when VYNIX payment integration is connected. No payment has been made and no coins have been added.`,
        [{ text: 'OK' }]
      );
      return;
    }

    Alert.alert(
      'Payment unavailable',
      'This payment method is not available yet.'
    );
  };

  const handleOtherPayment = () => {
    Alert.alert(
      'Other payment methods',
      'Additional payment methods will be introduced as VYNIX expands.'
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* TOP HEADER */}
      <View
        style={[
          styles.header,
          {
            paddingTop: insets.top,
            height: 58 + insets.top,
          },
        ]}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.headerButton}
          activeOpacity={0.7}
          accessibilityLabel="Go back"
        >
          <Ionicons name="arrow-back" size={23} color={BLACK} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Get Coins</Text>

        <View style={styles.headerButton} />
      </View>

      {/* MAIN CONTENT */}
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* INTRODUCTION */}
        <View style={styles.introSection}>
          <View style={styles.coinDisplay}>
            <VynixCoin size={88} />
          </View>

          <Text style={styles.heading}>VYNIX Coins</Text>

          <Text style={styles.subtitle}>
            More ways to support, connect and enjoy VYNIX.
          </Text>
        </View>

        {/* COIN BALANCE */}
        <View style={styles.balanceCard}>
          <View style={styles.balanceContent}>
            <Text style={styles.balanceLabel}>
              YOUR COIN BALANCE
            </Text>

            <View style={styles.balanceRow}>
              <VynixCoin size={34} />

              <Text style={styles.balanceAmount}>0</Text>
            </View>

            <Text style={styles.balanceCaption}>
              Available coins
            </Text>
          </View>

          <View style={styles.balanceIcon}>
            <Ionicons
              name="wallet-outline"
              size={26}
              color={PINK}
            />
          </View>
        </View>

        {/* COIN PACKAGES */}
        <View style={styles.packageSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              Choose your package
            </Text>

            <Text style={styles.sectionSubtitle}>
              Select how many coins you want to purchase.
            </Text>
          </View>

          <View style={styles.packageGrid}>
            {coinPackages.map((item) => {
              const isSelected = selectedPackage === item.id;

              return (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.packageCard,
                    isSelected && styles.selectedPackage,
                  ]}
                  onPress={() => setSelectedPackage(item.id)}
                  activeOpacity={0.8}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isSelected }}
                  accessibilityLabel={`${item.coins} VYNIX Coins, ${item.price}`}
                >
                  {item.popular && (
                    <View style={styles.popularBadge}>
                      <Text style={styles.popularText}>
                        POPULAR
                      </Text>
                    </View>
                  )}

                  {isSelected && (
                    <View style={styles.selectedIndicator}>
                      <Ionicons
                        name="checkmark-circle"
                        size={21}
                        color={PINK}
                      />
                    </View>
                  )}

                  <VynixCoin size={42} />

                  <Text style={styles.packageCoins}>
                    {item.coins}
                  </Text>

                  <Text style={styles.packageLabel}>
                    VYNIX Coins
                  </Text>

                  <View style={styles.packageDivider} />

                  <Text style={styles.packagePrice}>
                    {item.price}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* PAYMENT METHODS */}
        <View style={styles.paymentSection}>
          <Text style={styles.sectionTitle}>
            Payment method
          </Text>

          <Text style={styles.sectionSubtitle}>
            Choose your preferred payment option.
          </Text>

          {/* M-PESA */}
          <TouchableOpacity
            style={[
              styles.paymentMethod,
              selectedPayment === 'mpesa' && styles.selectedPayment,
            ]}
            onPress={() => setSelectedPayment('mpesa')}
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityState={{ selected: selectedPayment === 'mpesa' }}
          >
            <View style={styles.mpesaIcon}>
              <Text style={styles.mpesaLetter}>M</Text>
            </View>

            <View style={styles.paymentDetails}>
              <Text style={styles.paymentTitle}>M-Pesa</Text>

              <Text style={styles.paymentSubtitle}>
                Mobile money · Kenya
              </Text>
            </View>

            <Ionicons
              name={
                selectedPayment === 'mpesa'
                  ? 'checkmark-circle'
                  : 'ellipse-outline'
              }
              size={22}
              color={
                selectedPayment === 'mpesa' ? PINK : '#BBBBBB'
              }
            />
          </TouchableOpacity>

          {/* OTHER PAYMENT METHODS */}
          <TouchableOpacity
            style={styles.paymentMethod}
            onPress={handleOtherPayment}
            activeOpacity={0.8}
          >
            <View style={styles.otherPaymentIcon}>
              <Ionicons
                name="card-outline"
                size={23}
                color={PINK}
              />
            </View>

            <View style={styles.paymentDetails}>
              <Text style={styles.paymentTitle}>
                Other payment methods
              </Text>

              <Text style={styles.paymentSubtitle}>
                More options coming soon
              </Text>
            </View>

            <Ionicons
              name="chevron-forward"
              size={20}
              color="#999999"
            />
          </TouchableOpacity>
        </View>

        {/* PAYMENT SAFETY INFORMATION */}
        <View style={styles.infoBox}>
          <Ionicons
            name="shield-checkmark-outline"
            size={20}
            color={PINK}
          />

          <Text style={styles.infoText}>
            Your VYNIX Coins and transactions will be managed
            through the VYNIX payment system. Real purchases
            will be enabled after secure payment integration.
            No payment is processed on this screen.
          </Text>
        </View>
      </ScrollView>

      {/* BOTTOM PURCHASE BAR */}
      <View
        style={[
          styles.bottomBar,
          {
            paddingBottom: 14 + insets.bottom,
          },
        ]}
      >
        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>
            Selected package
          </Text>

          <Text style={styles.totalPrice}>
            {selected?.price ?? 'KSh 0'}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.purchaseButton}
          onPress={handlePurchase}
          activeOpacity={0.85}
          accessibilityRole="button"
          accessibilityLabel="Continue with selected coin package"
        >
          <Text style={styles.purchaseButtonText}>
            Continue
          </Text>

          <Ionicons
            name="arrow-forward"
            size={19}
            color="#FFFFFF"
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  scrollView: {
    flex: 1,
  },

  // HEADER
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    backgroundColor: '#FFFFFF',
  },

  headerButton: {
    width: 40,
    height: 42,
    justifyContent: 'center',
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: BLACK,
  },

  scrollContent: {
    paddingBottom: 28,
  },

  // SIGNATURE GOLD COIN
  coinDisplay: {
    width: 116,
    height: 116,
    borderRadius: 58,
    backgroundColor: '#FBF6E9',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  coinOuter: {
    backgroundColor: '#B98432',
    borderColor: '#8A5D1F',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#8A5D1F',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.28,
    shadowRadius: 5,
  },

  coinInner: {
    flex: 1,
    width: '100%',
    backgroundColor: '#D7AC55',
    borderColor: '#F2D58C',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },

  coinHighlight: {
    position: 'absolute',
    top: '13%',
    left: '18%',
    width: '43%',
    height: '16%',
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.32)',
    transform: [{ rotate: '-28deg' }],
  },

  coinLetter: {
    color: PINK,
    fontWeight: '900',
    includeFontPadding: false,
    textShadowColor: '#8C641F',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
    textAlign: 'center',
    textAlignVertical: 'center',
  },

  // INTRODUCTION
  introSection: {
    alignItems: 'center',
    paddingTop: 27,
    paddingBottom: 24,
    paddingHorizontal: 20,
  },

  heading: {
    fontSize: 26,
    fontWeight: '800',
    color: BLACK,
    marginTop: 5,
  },

  subtitle: {
    fontSize: 13,
    color: GREY,
    marginTop: 7,
    textAlign: 'center',
  },

  // BALANCE
  balanceCard: {
    marginHorizontal: 18,
    padding: 19,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#F9A8D4',
    backgroundColor: '#FFF5FA',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  balanceContent: {
    flex: 1,
  },

  balanceLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    color: GREY,
  },

  balanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    marginTop: 12,
  },

  balanceAmount: {
    fontSize: 30,
    fontWeight: '800',
    color: BLACK,
  },

  balanceCaption: {
    fontSize: 11,
    color: '#999999',
    marginTop: 6,
  },

  balanceIcon: {
    width: 47,
    height: 47,
    borderRadius: 24,
    backgroundColor: '#FCE7F3',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // SECTION HEADERS
  packageSection: {
    paddingHorizontal: 18,
    marginTop: 29,
  },

  sectionHeader: {
    marginBottom: 17,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: BLACK,
  },

  sectionSubtitle: {
    fontSize: 12,
    color: GREY,
    marginTop: 6,
  },

  // PACKAGES
  packageGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 13,
  },

  packageCard: {
    width: '48%',
    minHeight: 178,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#EAEAEA',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 17,
    paddingHorizontal: 8,
    position: 'relative',
  },

  selectedPackage: {
    borderColor: PINK,
    borderWidth: 1.7,
    backgroundColor: '#FFFAFD',
  },

  popularBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: PINK,
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderTopRightRadius: 12,
    borderBottomLeftRadius: 9,
  },

  popularText: {
    color: '#FFFFFF',
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 0.5,
  },

  selectedIndicator: {
    position: 'absolute',
    top: 9,
    left: 9,
  },

  packageCoins: {
    fontSize: 21,
    fontWeight: '800',
    color: BLACK,
    marginTop: 9,
  },

  packageLabel: {
    fontSize: 11,
    color: GREY,
    marginTop: 3,
  },

  packageDivider: {
    width: '65%',
    height: 1,
    backgroundColor: '#EEEEEE',
    marginTop: 11,
  },

  packagePrice: {
    fontSize: 15,
    fontWeight: '800',
    color: PINK,
    marginTop: 10,
  },

  // PAYMENT
  paymentSection: {
    paddingHorizontal: 18,
    marginTop: 30,
  },

  paymentMethod: {
    minHeight: 72,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    marginTop: 11,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
  },

  selectedPayment: {
    borderColor: PINK,
    backgroundColor: '#FFFAFD',
  },

  mpesaIcon: {
    width: 43,
    height: 43,
    borderRadius: 12,
    backgroundColor: '#EAF7EF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  mpesaLetter: {
    fontSize: 23,
    fontWeight: '900',
    color: '#159447',
  },

  otherPaymentIcon: {
    width: 43,
    height: 43,
    borderRadius: 12,
    backgroundColor: '#FCE7F3',
    alignItems: 'center',
    justifyContent: 'center',
  },

  paymentDetails: {
    flex: 1,
    marginLeft: 12,
  },

  paymentTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#222222',
  },

  paymentSubtitle: {
    fontSize: 11,
    color: GREY,
    marginTop: 4,
  },

  // INFORMATION
  infoBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginHorizontal: 19,
    marginTop: 23,
    paddingBottom: 10,
  },

  infoText: {
    flex: 1,
    fontSize: 11,
    lineHeight: 18,
    color: GREY,
  },

  // BOTTOM PURCHASE BAR
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingTop: 13,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
  },

  totalContainer: {
    flex: 1,
  },

  totalLabel: {
    fontSize: 11,
    color: GREY,
  },

  totalPrice: {
    fontSize: 20,
    fontWeight: '800',
    color: BLACK,
    marginTop: 4,
  },

  purchaseButton: {
    height: 49,
    minWidth: 148,
    borderRadius: 11,
    backgroundColor: PINK,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingHorizontal: 18,
  },

  purchaseButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
});
