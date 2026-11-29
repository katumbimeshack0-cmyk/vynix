
import React from 'react';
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



export default function WalletScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
<StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={25} color="#111111" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Balance</Text>

        <TouchableOpacity>
          <Ionicons
            name="time-outline"
            size={25}
            color="#111111"
          />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Wallet Balance</Text>

<Text style={styles.balanceAmount}>KSh â€”</Text>

<Text style={styles.currency}>Your VYNIX Wallet funds</Text>

          <View style={styles.balanceActions}>
            <TouchableOpacity
  style={styles.withdrawButton}
  onPress={() => router.push('/withdrawals')}
>
              <Ionicons name="arrow-up-outline" size={19} color="#FFFFFF" />
              <Text style={styles.withdrawText}>Withdraw</Text>
            </TouchableOpacity>

            <TouchableOpacity
  style={styles.depositButton}
  onPress={() => router.push('/add-money')}
  activeOpacity={0.8}
>
              <Ionicons name="add-outline" size={20} color="#111111" />
              <Text style={styles.depositText}>Add money</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.quickActions}>
          <TouchableOpacity
  style={styles.actionItem}
  onPress={() => router.push('/transactions')}
>
            <View style={styles.actionIcon}>
              <Ionicons name="wallet-outline" size={25} color="#7C3AED" />
            </View>
            <Text style={styles.actionText}>Transactions</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionItem}>
            <View style={styles.actionIcon}>
              <Ionicons name="gift-outline" size={25} color="#EC4899" />
            </View>
            <Text style={styles.actionText}>Get Coins</Text>
          </TouchableOpacity>

          <TouchableOpacity
  style={styles.actionItem}
  onPress={() => router.push('/coins')}
>
            <View style={styles.actionIcon}>
              <Ionicons name="card-outline" size={25} color="#7C3AED" />
            </View>
            <Text style={styles.actionText}>Payments</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>VYNIX Earnings</Text>
<TouchableOpacity onPress={() =>  router.push('/earnings-breakdown')}>
  <Text style={styles.viewAll}>View breakdown</Text>
</TouchableOpacity>
</View>

<View style={styles.earningsCard}>
  <View>
    <Text style={styles.earningLabel}>Total VYNIX Earnings</Text>
    <Text style={styles.earningAmount}>KSh 0.00</Text>
  </View>

  <View style={styles.earningIcon}>
    <Ionicons name="wallet-outline" size={27} color="#7C3AED" />
  </View>
</View>

<View style={styles.earningsSummary}>
  <View style={styles.earningsSummaryItem}>
    <Text style={styles.earningsSummaryLabel}>Available to Withdraw</Text>
    <Text style={styles.earningsSummaryAmount}>KSh 0.00</Text>
  </View>

  <View style={styles.earningsSummaryDivider} />

  <View style={styles.earningsSummaryItem}>
    <Text style={styles.earningsSummaryLabel}>Pending Earnings</Text>
    <Text style={styles.earningsSummaryAmount}>KSh 0.00</Text>
  </View>
</View>
</View>

<View style={styles.section}>
  <Text style={styles.sectionTitle}>Payment methods</Text>

  <TouchableOpacity style={styles.paymentRow}>
    <Ionicons
      name="phone-portrait-outline"
      size={25}
      color="#7C3AED"
    />

    <View style={styles.paymentDetails}>
      <Text style={styles.paymentTitle}>M-Pesa</Text>
      <Text style={styles.paymentSubtitle}>
        Kenya mobile payments
      </Text>
    </View>

    <View style={styles.paymentBadge}>
      <Text style={styles.paymentBadgeText}>Primary</Text>
    </View>
  </TouchableOpacity>
</View>
        <View style={styles.footer}>
          <Ionicons name="shield-checkmark-outline" size={17} color="#777777" />
          <Text style={styles.footerText}>
            Your money deserves security.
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
    justifyContent: 'space-between',
    borderBottomWidth: 0.5,
    borderBottomColor: '#EEEEEE',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111111',
  },
  balanceCard: {
    backgroundColor: '#F8F5FF',
    margin: 16,
    padding: 22,
    borderRadius: 16,
  },
  balanceLabel: {
    fontSize: 14,
    color: '#666666',
  },
  balanceAmount: {
    fontSize: 38,
    fontWeight: '800',
    color: '#111111',
    marginTop: 8,
  },
  currency: {
    fontSize: 12,
    color: '#888888',
    marginTop: 4,
  },
  balanceActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 25,
  },
  withdrawButton: {
    flex: 1,
    height: 46,
    borderRadius: 24,
    backgroundColor: '#7C3AED',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  withdrawText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  depositButton: {
    flex: 1,
    height: 46,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  depositText: {
    color: '#111111',
    fontWeight: '700',
    fontSize: 14,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 20,
    borderBottomWidth: 8,
    borderBottomColor: '#F7F7F7',
  },
  actionItem: {
    alignItems: 'center',
    gap: 9,
  },
  actionIcon: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#F6F2FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333333',
  },
  section: {
    paddingHorizontal: 18,
    paddingTop: 23,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#111111',
    marginBottom: 15,
  },
  viewAll: {
    color: '#7C3AED',
    fontSize: 13,
    fontWeight: '700',
  },
  earningsCard: {
    padding: 18,
    backgroundColor: '#FAFAFA',
    borderRadius: 13,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  earningsSummary: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: '#FFFFFF',
  borderRadius: 12,
  paddingVertical: 16,
  paddingHorizontal: 14,
  marginTop: 12,
  borderWidth: 1,
  borderColor: '#EEEEEE',
},
earningsSummaryItem: {
  flex: 1,
},
earningsSummaryLabel: {
  fontSize: 11,
  color: '#777777',
  marginBottom: 7,
},
earningsSummaryAmount: {
  fontSize: 15,
  fontWeight: '700',
  color: '#222222',
},
earningsSummaryDivider: {
  width: 1,
  height: 35,
  backgroundColor: '#EEEEEE',
  marginHorizontal: 12,
},
  earningLabel: {
    fontSize: 13,
    color: '#777777',
  },
  earningAmount: {
    fontSize: 25,
    fontWeight: '800',
    color: '#111111',
    marginTop: 7,
  },
  earningIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F0E9FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTransactions: {
  alignItems: 'center',
  paddingVertical: 25,
  paddingHorizontal: 18,
},
emptyTransactionsTitle: {
  fontSize: 14,
  fontWeight: '700',
  color: '#222222',
  marginTop: 10,
},
emptyTransactionsText: {
  fontSize: 12,
  lineHeight: 18,
  color: '#888888',
  textAlign: 'center',
  marginTop: 5,
},
  transaction: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 0.7,
    borderBottomColor: '#EEEEEE',
  },
  transactionIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F6F2FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  transactionDetails: {
    flex: 1,
    marginLeft: 12,
  },
  transactionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#222222',
  },
  transactionSubtitle: {
    fontSize: 12,
    color: '#888888',
    marginTop: 4,
  },
  transactionAmount: {
    fontSize: 14,
    fontWeight: '700',
    color: '#222222',
    textAlign: 'right',
  },
  transactionDate: {
    fontSize: 11,
    color: '#999999',
    marginTop: 4,
    textAlign: 'right',
  },
  paymentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 17,
    borderBottomWidth: 0.7,
    borderBottomColor: '#EEEEEE',
  },
  paymentBadge: {
  backgroundColor: '#F3EFFF',
  paddingHorizontal: 11,
  paddingVertical: 6,
  borderRadius: 20,
},
paymentBadgeText: {
  fontSize: 11,
  fontWeight: '700',
  color: '#7C3AED',
},
  paymentDetails: {
    flex: 1,
    marginLeft: 14,
  },
  paymentTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#222222',
  },
  paymentSubtitle: {
    fontSize: 12,
    color: '#888888',
    marginTop: 4,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 7,
    padding: 25,
  },
  footerText: {
    fontSize: 12,
    color: '#777777',
  },
});
