import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Stack, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MyOrdersScreen() {
  return (
    <SafeAreaView
      style={styles.container}
      edges={['top', 'bottom', 'left', 'right']}
    >
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar style="dark" />

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={23} color="#111111" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>MY ORDERS</Text>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.introSection}>
          <Text style={styles.title}>Your Orders</Text>
          <Text style={styles.subtitle}>
            View your purchases and follow their delivery progress.
          </Text>
        </View>

        <View style={styles.filterSection}>
          <View style={styles.filterActive}>
            <Text style={styles.filterActiveText}>All Orders</Text>
          </View>

          <View style={styles.filterInactive}>
            <Text style={styles.filterText}>Processing</Text>
          </View>

          <View style={styles.filterInactive}>
            <Text style={styles.filterText}>Delivered</Text>
          </View>
        </View>

        <View style={styles.emptySection}>
          <View style={styles.emptyIcon}>
            <Ionicons
              name="cube-outline"
              size={36}
              color="#EC4899"
            />
          </View>

          <Text style={styles.emptyTitle}>No orders yet</Text>

          <Text style={styles.emptyDescription}>
            When you purchase something on VYNIX,
            your orders and delivery updates will appear here.
          </Text>

          <TouchableOpacity
            style={styles.shopButton}
            onPress={() => router.push('/shop')}
            activeOpacity={0.85}
          >
            <Text style={styles.shopButtonText}>
              Start Shopping
            </Text>

            <Ionicons
              name="arrow-forward"
              size={17}
              color="#FFFFFF"
            />
          </TouchableOpacity>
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  backButton: {
    width: 42,
    height: 42,
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    color: '#111111',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 1,
  },
  headerSpacer: {
    width: 42,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  introSection: {
    paddingTop: 27,
    paddingBottom: 22,
  },
  title: {
    color: '#111111',
    fontSize: 27,
    fontWeight: '800',
  },
  subtitle: {
    color: '#777777',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8,
  },
  filterSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    gap: 8,
  },
  filterActive: {
    paddingHorizontal: 15,
    height: 36,
    borderRadius: 20,
    backgroundColor: '#EC4899',
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterActiveText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  filterInactive: {
    paddingHorizontal: 15,
    height: 36,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#EAEAEA',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterText: {
    color: '#666666',
    fontSize: 12,
    fontWeight: '600',
  },
  emptySection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingBottom: 55,
  },
  emptyIcon: {
    width: 76,
    height: 76,
    borderRadius: 23,
    backgroundColor: '#FFF1F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    color: '#171717',
    fontSize: 18,
    fontWeight: '800',
    marginTop: 22,
  },
  emptyDescription: {
    color: '#888888',
    fontSize: 13,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 10,
  },
  shopButton: {
    height: 48,
    paddingHorizontal: 22,
    borderRadius: 12,
    backgroundColor: '#EC4899',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 25,
    gap: 10,
  },
  shopButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});