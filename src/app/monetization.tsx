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
import { SafeAreaView } from 'react-native-safe-area-context';

const monetizationOptions = [
  {
    title: 'Gifts & Live Rewards',
    description: 'Receive gifts and rewards from your audience.',
    icon: 'gift-outline' as const,
    route: '/live-rewards',
  },
  {
    title: 'Fan Tips',
    description: 'Let your supporters send you tips.',
    icon: 'heart-outline' as const,
    route: '/fan-tips',
  },
  {
    title: 'Earnings Overview',
    description: 'View your creator earnings and performance.',
    icon: 'wallet-outline' as const,
    route: '/earnings',
  },
  {
    title: 'Withdrawal Management',
    description: 'Manage your payouts and withdrawal methods.',
    icon: 'card-outline' as const,
    route: '/withdrawals',
  },
];

export default function MonetizationScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color="#111111" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Monetization</Text>

        <View style={styles.headerRight} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.intro}>
          <Text style={styles.title}>Earn with VYNIX</Text>
          <Text style={styles.subtitle}>
            Discover ways to earn from your creativity and build your
            creator business.
          </Text>
        </View>

        <View style={styles.statusCard}>
          <View style={styles.statusTop}>
            <View style={styles.statusIcon}>
              <Ionicons
                name="trending-up-outline"
                size={25}
                color="#EC4899"
              />
            </View>

            <View style={styles.statusBadge}>
              <Text style={styles.statusBadgeText}>SETUP REQUIRED</Text>
            </View>
          </View>

          <Text style={styles.statusTitle}>Creator monetization</Text>

          <Text style={styles.statusDescription}>
            Complete your creator setup to access eligible earning
            opportunities.
          </Text>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <Ionicons
              name="information-circle-outline"
              size={18}
              color="#777777"
            />
            <Text style={styles.infoText}>
              Eligibility and earning features will be managed through
              your VYNIX creator account.
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>MONETIZATION TOOLS</Text>

        <View style={styles.optionsCard}>
          {monetizationOptions.map((item, index) => (
            <TouchableOpacity
              key={item.title}
              style={[
                styles.option,
                index !== monetizationOptions.length - 1 &&
                  styles.optionBorder,
              ]}
              activeOpacity={0.7}
              onPress={() => router.push(item.route as any)}
            >
              <View style={styles.optionIcon}>
                <Ionicons
                  name={item.icon}
                  size={23}
                  color="#222222"
                />
              </View>

              <View style={styles.optionContent}>
                <Text style={styles.optionTitle}>{item.title}</Text>
                <Text style={styles.optionDescription}>
                  {item.description}
                </Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={19}
                color="#A0A0A0"
              />
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.note}>
          <Ionicons
            name="shield-checkmark-outline"
            size={19}
            color="#7C3AED"
          />
          <Text style={styles.noteText}>
            VYNIX keeps creator earnings, wallet balances and VYNIX Coins
            separate for clear financial tracking.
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
  statusCard: {
    marginHorizontal: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
  },
  statusTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statusIcon: {
    width: 45,
    height: 45,
    borderRadius: 12,
    backgroundColor: '#FDF0F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusBadge: {
    backgroundColor: '#FFF3E8',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 5,
  },
  statusBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#A65B16',
    letterSpacing: 0.4,
  },
  statusTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111111',
    marginTop: 17,
  },
  statusDescription: {
    fontSize: 13,
    lineHeight: 20,
    color: '#777777',
    marginTop: 6,
  },
  divider: {
    height: 1,
    backgroundColor: '#EEEEEE',
    marginVertical: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  infoText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 18,
    color: '#777777',
    marginLeft: 8,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#888888',
    letterSpacing: 0.8,
    marginHorizontal: 20,
    marginTop: 30,
    marginBottom: 12,
  },
  optionsCard: {
    marginHorizontal: 18,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 14,
    paddingHorizontal: 15,
  },
  option: {
    minHeight: 83,
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  optionIcon: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: '#F7F7F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionContent: {
    flex: 1,
    marginLeft: 13,
    marginRight: 8,
  },
  optionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#171717',
  },
  optionDescription: {
    fontSize: 12,
    color: '#888888',
    marginTop: 5,
    lineHeight: 17,
  },
  note: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginHorizontal: 20,
    marginTop: 22,
  },
  noteText: {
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