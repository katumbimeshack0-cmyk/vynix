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

type Transaction = {
  id: string;
  title: string;
  description: string;
  date: string;
  amount: string;
  type: 'in' | 'out';
  status: 'Completed' | 'Pending' | 'Failed';
  icon: keyof typeof Ionicons.glyphMap;
};

const transactions: Transaction[] = [
  {
    id: '1',
    title: 'M-Pesa Deposit',
    description: 'Money added to wallet',
    date: 'Today · 10:45 AM',
    amount: '+ KSh 2,000.00',
    type: 'in',
    status: 'Completed',
    icon: 'phone-portrait-outline',
  },
  {
    id: '2',
    title: 'Coin Purchase',
    description: 'VYNIX Coins',
    date: 'Yesterday · 3:20 PM',
    amount: '- KSh 500.00',
    type: 'out',
    status: 'Completed',
    icon: 'wallet-outline',
  },
  {
    id: '3',
    title: 'Creator Rewards',
    description: 'Creator earnings',
    date: '10 Nov 2026 · 11:15 AM',
    amount: '+ KSh 1,500.00',
    type: 'in',
    status: 'Completed',
    icon: 'gift-outline',
  },
  {
    id: '4',
    title: 'Withdrawal',
    description: 'M-Pesa withdrawal',
    date: '9 Nov 2026 · 2:30 PM',
    amount: '- KSh 800.00',
    type: 'out',
    status: 'Pending',
    icon: 'arrow-up-circle-outline',
  },
];

export default function TransactionsScreen() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Money In', 'Money Out'];

  const filteredTransactions = transactions.filter((transaction) => {
    if (activeFilter === 'Money In') {
      return transaction.type === 'in';
    }

    if (activeFilter === 'Money Out') {
      return transaction.type === 'out';
    }

    return true;
  });

  const getStatusStyle = (status: Transaction['status']) => {
    if (status === 'Completed') return styles.completed;
    if (status === 'Pending') return styles.pending;
    return styles.failed;
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={23} color="#111111" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Transaction History</Text>

        <TouchableOpacity
          style={styles.helpButton}
          onPress={() => {}}
        >
          <Ionicons
            name="help-circle-outline"
            size={23}
            color="#222222"
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Page heading */}
        <View style={styles.headingSection}>
          <Text style={styles.heading}>Your activity</Text>
          <Text style={styles.subheading}>
            Review your payments and wallet transactions.
          </Text>
        </View>

        {/* Filters */}
        <View style={styles.filterContainer}>
          {filters.map((filter) => {
            const isActive = activeFilter === filter;

            return (
              <TouchableOpacity
                key={filter}
                style={[
                  styles.filterButton,
                  isActive && styles.activeFilter,
                ]}
                onPress={() => setActiveFilter(filter)}
              >
                <Text
                  style={[
                    styles.filterText,
                    isActive && styles.activeFilterText,
                  ]}
                >
                  {filter}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Transaction list */}
        <View style={styles.listHeader}>
          <Text style={styles.listTitle}>Recent transactions</Text>
          <Text style={styles.transactionCount}>
            {filteredTransactions.length} transactions
          </Text>
        </View>

        {filteredTransactions.length > 0 ? (
          filteredTransactions.map((transaction) => (
            <TouchableOpacity
              key={transaction.id}
              style={styles.transactionItem}
              activeOpacity={0.7}
            >
              <View style={styles.transactionIcon}>
                <Ionicons
                  name={transaction.icon}
                  size={23}
                  color="#222222"
                />
              </View>

              <View style={styles.transactionDetails}>
                <Text style={styles.transactionTitle}>
                  {transaction.title}
                </Text>

                <Text style={styles.transactionDescription}>
                  {transaction.description}
                </Text>

                <Text style={styles.transactionDate}>
                  {transaction.date}
                </Text>
              </View>

              <View style={styles.amountSection}>
                <Text
                  style={[
                    styles.amount,
                    transaction.type === 'in'
                      ? styles.incomeAmount
                      : styles.expenseAmount,
                  ]}
                >
                  {transaction.amount}
                </Text>

                <View
                  style={[
                    styles.statusBadge,
                    getStatusStyle(transaction.status),
                  ]}
                >
                  <Text style={styles.statusText}>
                    {transaction.status}
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.emptyState}>
            <Ionicons
              name="receipt-outline"
              size={42}
              color="#AAAAAA"
            />
            <Text style={styles.emptyTitle}>
              No transactions found
            </Text>
            <Text style={styles.emptyDescription}>
              Your transactions will appear here.
            </Text>
          </View>
        )}

        {/* Information */}
        <View style={styles.infoSection}>
          <Ionicons
            name="shield-checkmark-outline"
            size={19}
            color="#777777"
          />
          <Text style={styles.infoText}>
            Your transaction activity is protected.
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
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F1F1',
  },

  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111111',
  },

  helpButton: {
    width: 40,
    height: 40,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },

  scrollContent: {
    paddingBottom: 35,
  },

  headingSection: {
    paddingHorizontal: 20,
    paddingTop: 25,
    paddingBottom: 22,
  },

  heading: {
    fontSize: 25,
    fontWeight: '700',
    color: '#111111',
  },

  subheading: {
    fontSize: 14,
    color: '#777777',
    marginTop: 7,
    lineHeight: 21,
  },

  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 10,
    marginBottom: 27,
  },

  filterButton: {
    paddingHorizontal: 19,
    paddingVertical: 10,
    borderRadius: 22,
    backgroundColor: '#F4F4F4',
  },

  activeFilter: {
    backgroundColor: '#111111',
  },

  filterText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#555555',
  },

  activeFilterText: {
    color: '#FFFFFF',
  },

  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 10,
  },

  listTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111111',
  },

  transactionCount: {
    fontSize: 12,
    color: '#888888',
  },

  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 17,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F2',
  },

  transactionIcon: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  transactionDetails: {
    flex: 1,
  },

  transactionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#151515',
  },

  transactionDescription: {
    fontSize: 12,
    color: '#777777',
    marginTop: 4,
  },

  transactionDate: {
    fontSize: 11,
    color: '#999999',
    marginTop: 5,
  },

  amountSection: {
    alignItems: 'flex-end',
    marginLeft: 5,
  },

  amount: {
    fontSize: 13,
    fontWeight: '700',
  },

  incomeAmount: {
    color: '#16834A',
  },

  expenseAmount: {
    color: '#222222',
  },

  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    marginTop: 7,
  },

  completed: {
    backgroundColor: '#EAF7EF',
  },

  pending: {
    backgroundColor: '#FFF5E5',
  },

  failed: {
    backgroundColor: '#FDECEC',
  },

  statusText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#555555',
  },

  emptyState: {
    alignItems: 'center',
    paddingVertical: 55,
    paddingHorizontal: 25,
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#222222',
    marginTop: 15,
  },

  emptyDescription: {
    fontSize: 13,
    color: '#888888',
    marginTop: 7,
    textAlign: 'center',
  },

  infoSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 30,
    paddingHorizontal: 20,
    gap: 8,
  },

  infoText: {
    fontSize: 12,
    color: '#888888',
  },
});