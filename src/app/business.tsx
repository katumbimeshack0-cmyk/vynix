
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

export default function BusinessScreen() {
  const router = useRouter();

  const showComingSoon = (feature: string) => {
    Alert.alert(feature, 'This feature is coming soon to VYNIX.');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={25} color="#111111" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Business Home</Text>

        <TouchableOpacity onPress={() => showComingSoon('Business Help')}>
          <Ionicons name="help-circle-outline" size={25} color="#111111" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>

        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeTitle}>Grow with VYNIX</Text>
          <Text style={styles.welcomeSubtitle}>
            Your business journey starts here.
          </Text>
        </View>

        <View style={styles.banner}>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerLabel}>VYNIX BUSINESS</Text>

            <Text style={styles.bannerTitle}>
              Build your brand.{'\n'}Reach the world.
            </Text>

            <Text style={styles.bannerSubtitle}>
              Unlock opportunities to grow your audience and business.
            </Text>

            <TouchableOpacity
              style={styles.bannerButton}
              onPress={() => showComingSoon('Business Tools')}
            >
              <Text style={styles.bannerButtonText}>Explore tools</Text>
              <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          <View style={styles.bannerIcon}>
            <Ionicons name="business-outline" size={55} color="#FFFFFF" />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account verification</Text>
          <Text style={styles.sectionSubtitle}>
            Build trust and establish your business identity.
          </Text>

          <TouchableOpacity
            style={styles.verificationCard}
            onPress={() => showComingSoon('Verify Business Account')}
          >
            <View style={styles.verificationIcon}>
              <Ionicons
                name="shield-checkmark-outline"
                size={27}
                color="#7C3AED"
              />
            </View>

            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>Verify your account</Text>
              <Text style={styles.cardDescription}>
                Apply for business verification on VYNIX.
              </Text>
              <Text style={styles.purpleText}>Start verification</Text>
            </View>

            <Ionicons name="chevron-forward" size={21} color="#999999" />
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recommended actions</Text>
          <Text style={styles.sectionSubtitle}>
            Take the next steps towards growing your business.
          </Text>

          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => showComingSoon('Complete your profile')}
          >
            <View style={styles.actionIcon}>
              <Ionicons name="person-outline" size={23} color="#7C3AED" />
            </View>

            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>Complete your profile</Text>
              <Text style={styles.cardDescription}>
                Make your business easier to discover.
              </Text>
            </View>

            <Ionicons name="chevron-forward" size={20} color="#999999" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => showComingSoon('Grow your audience')}
          >
            <View style={styles.actionIcon}>
              <Ionicons name="people-outline" size={23} color="#EC4899" />
            </View>

            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>Grow your audience</Text>
              <Text style={styles.cardDescription}>
                Connect with more people around the world.
              </Text>
            </View>

            <Ionicons name="chevron-forward" size={20} color="#999999" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => showComingSoon('Explore monetization')}
          >
            <View style={styles.actionIcon}>
              <Ionicons name="trending-up-outline" size={23} color="#7C3AED" />
            </View>

            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>Explore monetization</Text>
              <Text style={styles.cardDescription}>
                Discover opportunities to earn on VYNIX.
              </Text>
            </View>

            <Ionicons name="chevron-forward" size={20} color="#999999" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => showComingSoon('Business insights')}
          >
            <View style={styles.actionIcon}>
              <Ionicons name="analytics-outline" size={23} color="#EC4899" />
            </View>

            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>Understand your performance</Text>
              <Text style={styles.cardDescription}>
                Discover insights to improve your strategy.
              </Text>
            </View>

            <Ionicons name="chevron-forward" size={20} color="#999999" />
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Ionicons name="globe-outline" size={17} color="#888888" />
          <Text style={styles.footerText}>
            VYNIX Business · Opportunities without borders.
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
  welcomeSection: {
    paddingHorizontal: 20,
    paddingTop: 25,
    paddingBottom: 18,
  },
  welcomeTitle: {
    fontSize: 25,
    fontWeight: '800',
    color: '#111111',
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: '#777777',
    marginTop: 7,
  },
  banner: {
    marginHorizontal: 16,
    padding: 20,
    borderRadius: 17,
    backgroundColor: '#251044',
    flexDirection: 'row',
    alignItems: 'center',
  },
  bannerContent: {
    flex: 1,
  },
  bannerLabel: {
    color: '#E9C8FF',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  bannerTitle: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '800',
    lineHeight: 30,
    marginTop: 12,
  },
  bannerSubtitle: {
    color: '#D5C9E5',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 9,
  },
  bannerButton: {
    backgroundColor: '#EC4899',
    borderRadius: 22,
    paddingHorizontal: 16,
    paddingVertical: 11,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 17,
  },
  bannerButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  bannerIcon: {
    marginLeft: 8,
    opacity: 0.9,
  },
  section: {
    paddingHorizontal: 18,
    paddingTop: 27,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111111',
  },
  sectionSubtitle: {
    fontSize: 12,
    color: '#888888',
    marginTop: 6,
    marginBottom: 15,
    lineHeight: 18,
  },
  verificationCard: {
    backgroundColor: '#F8F5FF',
    padding: 16,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },
  verificationIcon: {
    width: 49,
    height: 49,
    borderRadius: 14,
    backgroundColor: '#EEE5FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardContent: {
    flex: 1,
    marginLeft: 13,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#222222',
  },
  cardDescription: {
    fontSize: 11,
    color: '#888888',
    marginTop: 5,
    lineHeight: 16,
  },
  purpleText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#7C3AED',
    marginTop: 9,
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 0.7,
    borderBottomColor: '#EEEEEE',
  },
  actionIcon: {
    width: 46,
    height: 46,
    borderRadius: 13,
    backgroundColor: '#F7F3FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    padding: 25,
  },
  footerText: {
    color: '#888888',
    fontSize: 11,
  },
});