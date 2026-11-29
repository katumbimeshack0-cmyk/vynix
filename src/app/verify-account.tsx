
import React from 'react';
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
import { useRouter } from 'expo-router';

export default function VerifyAccountScreen() {
  const router = useRouter();

  const showComingSoon = () => {
    Alert.alert(
      'Verification',
      'Business verification submissions will be available soon.'
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color="#111111" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Verify Account</Text>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.heroIcon}>
            <Ionicons
              name="shield-checkmark-outline"
              size={42}
              color="#EC4899"
            />
          </View>

          <Text style={styles.title}>Build trust with verification</Text>

          <Text style={styles.subtitle}>
            Verify your business identity and help customers recognise your
            authentic VYNIX business account.
          </Text>

          <View style={styles.statusCard}>
            <View style={styles.statusIcon}>
              <Ionicons
                name="time-outline"
                size={22}
                color="#888888"
              />
            </View>

            <View style={styles.statusContent}>
              <Text style={styles.statusTitle}>Not verified</Text>
              <Text style={styles.statusDescription}>
                Your business account has not been verified yet.
              </Text>
            </View>

            <View style={styles.statusBadge}>
              <Text style={styles.statusBadgeText}>Pending setup</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Why get verified?</Text>

          <View style={styles.benefitRow}>
            <Ionicons name="checkmark-circle-outline" size={22} color="#EC4899" />
            <View style={styles.benefitContent}>
              <Text style={styles.benefitTitle}>Build customer confidence</Text>
              <Text style={styles.benefitDescription}>
                Help customers identify your authentic business.
              </Text>
            </View>
          </View>

          <View style={styles.benefitRow}>
            <Ionicons name="checkmark-circle-outline" size={22} color="#EC4899" />
            <View style={styles.benefitContent}>
              <Text style={styles.benefitTitle}>Strengthen your presence</Text>
              <Text style={styles.benefitDescription}>
                Establish a more trusted business profile.
              </Text>
            </View>
          </View>

          <View style={styles.benefitRow}>
            <Ionicons name="checkmark-circle-outline" size={22} color="#EC4899" />
            <View style={styles.benefitContent}>
              <Text style={styles.benefitTitle}>Access business opportunities</Text>
              <Text style={styles.benefitDescription}>
                Prepare your account for eligible business features.
              </Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>What you may need</Text>

          <View style={styles.requirementCard}>
            <View style={styles.requirementRow}>
              <Ionicons name="person-outline" size={21} color="#555555" />
              <Text style={styles.requirementText}>Identity information</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.requirementRow}>
              <Ionicons name="business-outline" size={21} color="#555555" />
              <Text style={styles.requirementText}>Business registration details</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.requirementRow}>
              <Ionicons name="document-text-outline" size={21} color="#555555" />
              <Text style={styles.requirementText}>Supporting business documents</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.continueButton}
            onPress={showComingSoon}
            activeOpacity={0.85}
          >
            <Text style={styles.continueButtonText}>Start Verification</Text>
            <Ionicons name="arrow-forward" size={19} color="#FFFFFF" />
          </TouchableOpacity>

          <Text style={styles.footerNote}>
            Verification requirements and approval are subject to VYNIX
            policies. Submissions are not yet available.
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
  heroIcon: {
    width: 76,
    height: 76,
    borderRadius: 22,
    backgroundColor: '#FCE7F3',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: 18,
    marginBottom: 20,
  },
  title: {
    fontSize: 25,
    fontWeight: '800',
    color: '#111111',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 22,
    color: '#777777',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 28,
  },
  statusCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FAFAFA',
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 14,
    padding: 14,
    marginBottom: 30,
  },
  statusIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#EEEEEE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusContent: {
    flex: 1,
    marginLeft: 12,
  },
  statusTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111111',
  },
  statusDescription: {
    fontSize: 12,
    color: '#888888',
    marginTop: 4,
  },
  statusBadge: {
    backgroundColor: '#F1F1F1',
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 7,
  },
  statusBadgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#777777',
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111111',
    marginBottom: 18,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  benefitContent: {
    flex: 1,
    marginLeft: 12,
  },
  benefitTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#222222',
  },
  benefitDescription: {
    fontSize: 12,
    color: '#888888',
    marginTop: 5,
    lineHeight: 18,
  },
  requirementCard: {
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 13,
    paddingHorizontal: 15,
    marginBottom: 26,
  },
  requirementRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
  },
  requirementText: {
    fontSize: 13,
    color: '#333333',
    marginLeft: 13,
  },
  divider: {
    height: 1,
    backgroundColor: '#EEEEEE',
  },
  continueButton: {
    height: 54,
    backgroundColor: '#EC4899',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  continueButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  footerNote: {
    fontSize: 11,
    lineHeight: 17,
    color: '#999999',
    textAlign: 'center',
    marginTop: 16,
  },
});
