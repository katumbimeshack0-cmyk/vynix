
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

const terms = [
  {
    number: '01',
    title: 'Eligible content',
    description:
      'Only content that follows VYNIX Community Guidelines and applicable advertising policies may be promoted.',
  },
  {
    number: '02',
    title: 'Accurate information',
    description:
      'Promotional content must use honest descriptions, accurate claims and appropriate images or videos.',
  },
  {
    number: '03',
    title: 'Restricted content',
    description:
      'Content involving prohibited products, misleading claims, harmful activities or unlawful services may be rejected.',
  },
  {
    number: '04',
    title: 'Promotion review',
    description:
      'VYNIX may review submitted promotions before approval. Submission does not guarantee acceptance or reach.',
  },
  {
    number: '05',
    title: 'Promotion payments',
    description:
      'Promotion prices, available payment methods and applicable charges will be displayed before payment is confirmed.',
  },
  {
    number: '06',
    title: 'Performance results',
    description:
      'Views, engagement and audience reach are not guaranteed. Results depend on audience behaviour and platform delivery.',
  },
  {
    number: '07',
    title: 'Cancellation and refunds',
    description:
      'Cancellation eligibility and refund conditions will be communicated before a promotion purchase is completed.',
  },
  {
    number: '08',
    title: 'Account responsibility',
    description:
      'You are responsible for the content you promote and for ensuring that you have the necessary rights and permissions.',
  },
];

export default function BoostTermsScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color="#111111" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Boost Content Terms</Text>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <Ionicons
              name="document-text-outline"
              size={34}
              color="#EC4899"
            />
          </View>

          <Text style={styles.title}>Promotion policies</Text>

          <Text style={styles.subtitle}>
            Understand the guidelines and conditions that apply when
            promoting content on VYNIX.
          </Text>

          <View style={styles.notice}>
            <Ionicons
              name="information-circle-outline"
              size={21}
              color="#EC4899"
            />
            <Text style={styles.noticeText}>
              These are preliminary in-app policy guidelines. Final legal
              terms must be approved and published by VYNIX before paid
              promotions launch.
            </Text>
          </View>

          <Text style={styles.sectionTitle}>Terms and conditions</Text>

          {terms.map((term) => (
            <View style={styles.termRow} key={term.number}>
              <Text style={styles.termNumber}>{term.number}</Text>

              <View style={styles.termContent}>
                <Text style={styles.termTitle}>{term.title}</Text>
                <Text style={styles.termDescription}>
                  {term.description}
                </Text>
              </View>
            </View>
          ))}

          <View style={styles.footer}>
            <Text style={styles.footerTitle}>Need assistance?</Text>
            <Text style={styles.footerDescription}>
              Contact VYNIX Support if you have questions about content
              promotion policies.
            </Text>

            <TouchableOpacity
              style={styles.supportButton}
              onPress={() =>
                router.push('/support' as any)
              }
            >
              <Text style={styles.supportButtonText}>Contact Support</Text>
              <Ionicons
                name="arrow-forward"
                size={17}
                color="#EC4899"
              />
            </TouchableOpacity>
          </View>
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
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  backButton: {
    width: 38,
    height: 38,
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    color: '#111111',
    marginLeft: 10,
  },
  headerSpacer: {
    width: 25,
  },
  content: {
    padding: 22,
    paddingBottom: 40,
  },
  iconContainer: {
    width: 66,
    height: 66,
    borderRadius: 18,
    backgroundColor: '#FCE7F3',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    marginBottom: 20,
  },
  title: {
    fontSize: 25,
    fontWeight: '800',
    color: '#111111',
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 22,
    color: '#777777',
    marginTop: 9,
    marginBottom: 22,
  },
  notice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFF7FB',
    borderWidth: 1,
    borderColor: '#F8D7E8',
    borderRadius: 12,
    padding: 14,
    marginBottom: 28,
  },
  noticeText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 19,
    color: '#666666',
    marginLeft: 10,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111111',
    marginBottom: 8,
  },
  termRow: {
    flexDirection: 'row',
    paddingVertical: 19,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  termNumber: {
    width: 38,
    fontSize: 13,
    fontWeight: '700',
    color: '#EC4899',
    paddingTop: 2,
  },
  termContent: {
    flex: 1,
  },
  termTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#222222',
  },
  termDescription: {
    fontSize: 13,
    lineHeight: 20,
    color: '#888888',
    marginTop: 6,
  },
  footer: {
    marginTop: 28,
    padding: 17,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 13,
  },
  footerTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#222222',
  },
  footerDescription: {
    fontSize: 12,
    lineHeight: 19,
    color: '#888888',
    marginTop: 7,
  },
  supportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
    gap: 8,
  },
  supportButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#EC4899',
  },
});
