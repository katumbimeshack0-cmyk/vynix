import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

const sections = [
  {
    title: '1. About VYNIX',
    body: 'VYNIX is a global digital platform that enables people to create, discover, share and interact with digital content. These Terms govern your access to and use of the VYNIX application and related services.',
  },
  {
    title: '2. Eligibility',
    body: 'You must satisfy the minimum age requirements applicable to your location. By using VYNIX, you confirm that you are legally eligible to access the services in your jurisdiction.',
  },
  {
    title: '3. Your Account',
    body: 'You are responsible for maintaining the confidentiality of your account credentials and for activities conducted through your account. Information provided during registration must be accurate and kept reasonably up to date.',
  },
  {
    title: '4. Content and Ownership',
    body: 'You retain ownership of content you create and publish. You grant VYNIX the limited permissions necessary to host, display, distribute and operate that content through the platform. You must have the rights required to upload and share your content.',
  },
  {
    title: '5. Acceptable Use',
    body: 'You agree not to misuse VYNIX, violate applicable laws, infringe intellectual property rights, harass others, distribute harmful content, manipulate platform features or interfere with the security and operation of the service.',
  },
  {
    title: '6. Community Standards',
    body: 'VYNIX aims to maintain a respectful and safe environment. Content or conduct that violates applicable laws or VYNIX community rules may be restricted or removed. Accounts may be subject to appropriate enforcement measures.',
  },
  {
    title: '7. Creator Features and Monetization',
    body: 'Certain features may allow eligible creators to receive gifts, tips, rewards or other payments. Access to these features is subject to eligibility requirements, applicable payment terms and availability in supported locations.',
  },
  {
    title: '8. Purchases and Transactions',
    body: 'Purchases, digital items, balances and withdrawals may be subject to additional terms, payment provider conditions, fees and regional restrictions. Transaction details will be presented through the relevant feature.',
  },
  {
    title: '9. Privacy and Data',
    body: 'Your use of VYNIX is also governed by our Privacy Policy, which explains how personal information is collected, used, stored and protected.',
  },
  {
    title: '10. Account Restrictions',
    body: 'VYNIX may restrict, suspend or terminate accounts where necessary to enforce platform rules, protect users, address security concerns or comply with legal obligations.',
  },
  {
    title: '11. Service Availability',
    body: 'We work to maintain a reliable platform, but continuous availability cannot be guaranteed. Features may change, be updated or become temporarily unavailable.',
  },
  {
    title: '12. Changes to These Terms',
    body: 'These Terms may be updated as VYNIX develops. Updated versions will be published through the platform, together with an appropriate indication of when they take effect.',
  },
  {
    title: '13. Contact and Support',
    body: 'For questions about these Terms, contact VYNIX through the support channels made available within the application.',
  },
];

export default function TermsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={23} color="#111111" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Terms of Service</Text>

        <View style={styles.headerRight} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.intro}>
          <Text style={styles.brand}>VYNIX</Text>

          <Text style={styles.pageTitle}>Terms of Service</Text>

          <Text style={styles.description}>
            Please read these terms carefully. They explain the rules
            that apply when using VYNIX.
          </Text>

          <Text style={styles.updated}>
            Last updated: November 15, 2026
          </Text>
        </View>

        <View style={styles.divider} />

        {sections.map((section, index) => (
          <View key={index} style={styles.section}>
            <Text style={styles.sectionTitle}>
              {section.title}
            </Text>

            <Text style={styles.sectionBody}>
              {section.body}
            </Text>

            {index !== sections.length - 1 && (
              <View style={styles.sectionDivider} />
            )}
          </View>
        ))}

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Related document
          </Text>

          <TouchableOpacity
            style={styles.privacyButton}
            onPress={() => router.push('/privacy')}
            activeOpacity={0.7}
          >
            <Text style={styles.privacyText}>
              Privacy Policy
            </Text>

            <Ionicons
              name="chevron-forward"
              size={17}
              color="#EC4899"
            />
          </TouchableOpacity>
        </View>

        <Text style={styles.brandFooter}>
          VYNIX · REDEFINING THE DIGITAL WORLD.
        </Text>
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
    height: 54,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  backButton: {
    width: 38,
    height: 38,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111111',
  },
  headerRight: {
    width: 38,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 25,
    paddingBottom: 35,
  },
  intro: {
    marginBottom: 22,
  },
  brand: {
    color: '#EC4899',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 12,
  },
  pageTitle: {
    color: '#111111',
    fontSize: 25,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  description: {
    color: '#777777',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 9,
  },
  updated: {
    color: '#999999',
    fontSize: 11,
    marginTop: 15,
  },
  divider: {
    height: 1,
    backgroundColor: '#EEEEEE',
    marginBottom: 23,
  },
  section: {
    marginBottom: 19,
  },
  sectionTitle: {
    color: '#171717',
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 8,
  },
  sectionBody: {
    color: '#666666',
    fontSize: 13,
    lineHeight: 21,
    fontWeight: '400',
  },
  sectionDivider: {
    height: 1,
    backgroundColor: '#F1F1F1',
    marginTop: 19,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
    paddingTop: 19,
    marginTop: 7,
  },
  footerText: {
    fontSize: 11,
    color: '#999999',
    marginBottom: 10,
  },
  privacyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  privacyText: {
    color: '#EC4899',
    fontSize: 14,
    fontWeight: '600',
  },
  brandFooter: {
    textAlign: 'center',
    fontSize: 9,
    color: '#AAAAAA',
    letterSpacing: 1,
    marginTop: 30,
  },
});