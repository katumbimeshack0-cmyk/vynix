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

const PINK = '#EC4899';
const PURPLE = '#7C3AED';

export default function AboutVynixScreen() {
  const router = useRouter();

  const features = [
    {
      icon: 'videocam-outline' as const,
      title: 'Create and Share',
      description:
        'Create videos, express yourself and share your moments with the world.',
    },
    {
      icon: 'people-outline' as const,
      title: 'Discover Creators',
      description:
        'Discover fresh content, connect with creators and build your community.',
    },
    {
      icon: 'wallet-outline' as const,
      title: 'Creator Opportunities',
      description:
        'Explore creator tools, monetization opportunities and digital payments.',
    },
  ];

  const handleAIHelp = () => {
    Alert.alert(
      'VYNIX AI Help',
      'Your intelligent support assistant is being prepared. Our goal is to provide users with helpful assistance around the clock, even when the VYNIX team is offline.'
    );
  };

  const handleContact = () => {
    router.push('/help-centre');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* HEADER */}

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={23} color="#111111" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>About VYNIX</Text>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* BRAND */}

        <View style={styles.brandSection}>
          <View style={styles.logoContainer}>
            <Text style={styles.logoText}>V</Text>
          </View>

          <Text style={styles.brandName}>VYNIX</Text>

          <Text style={styles.tagline}>
            Redefining the Digital World.
          </Text>

          <View style={styles.versionBadge}>
            <Text style={styles.versionText}>OUR PLATFORM</Text>
          </View>
        </View>

        {/* INTRODUCTION */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Welcome to VYNIX</Text>

          <Text style={styles.bodyText}>
            VYNIX is a digital platform designed to bring people,
            creativity, entertainment and opportunities together.
          </Text>

          <Text style={styles.bodyText}>
            Our vision is to create a connected digital world where
            everyone can express themselves, discover new experiences
            and grow their communities.
          </Text>
        </View>

        {/* MISSION */}

        <View style={styles.missionCard}>
          <View style={styles.missionIcon}>
            <Ionicons
              name="globe-outline"
              size={25}
              color={PURPLE}
            />
          </View>

          <Text style={styles.missionTitle}>Our Mission</Text>

          <Text style={styles.missionDescription}>
            To make digital experiences more accessible, creative
            and rewarding for everyone.
          </Text>
        </View>

        {/* FEATURES */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>The VYNIX Experience</Text>

          <Text style={styles.sectionSubtitle}>
            A platform built around creativity, connection and opportunity.
          </Text>

          {features.map((feature, index) => (
            <View key={feature.title} style={styles.featureRow}>
              <View style={styles.featureIcon}>
                <Ionicons
                  name={feature.icon}
                  size={22}
                  color={PINK}
                />
              </View>

              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>
                  {feature.title}
                </Text>

                <Text style={styles.featureDescription}>
                  {feature.description}
                </Text>
              </View>
            </View>
          ))}
        </View>

        {/* AI HELP */}

        <View style={styles.aiCard}>
          <View style={styles.aiTopRow}>
            <View style={styles.aiIcon}>
              <Ionicons
                name="sparkles-outline"
                size={25}
                color="#FFFFFF"
              />
            </View>

            <View style={styles.aiStatus}>
              <View style={styles.statusDot} />
              <Text style={styles.aiStatusText}>
                24/7 SUPPORT VISION
              </Text>
            </View>
          </View>

          <Text style={styles.aiTitle}>Meet VYNIX AI Help</Text>

          <Text style={styles.aiDescription}>
            Intelligent assistance designed to help users whenever
            they need it. From account questions to troubleshooting,
            VYNIX AI Help aims to provide support even when our team
            is offline.
          </Text>

          <View style={styles.aiDivider} />

          <View style={styles.aiBenefit}>
            <Ionicons
              name="checkmark-circle"
              size={18}
              color="#FFFFFF"
            />
            <Text style={styles.aiBenefitText}>
              Assistance around the clock
            </Text>
          </View>

          <View style={styles.aiBenefit}>
            <Ionicons
              name="checkmark-circle"
              size={18}
              color="#FFFFFF"
            />
            <Text style={styles.aiBenefitText}>
              Help with common user problems
            </Text>
          </View>

          <View style={styles.aiBenefit}>
            <Ionicons
              name="checkmark-circle"
              size={18}
              color="#FFFFFF"
            />
            <Text style={styles.aiBenefitText}>
              Guided troubleshooting and solutions
            </Text>
          </View>

          <TouchableOpacity
            style={styles.aiButton}
            onPress={handleAIHelp}
            activeOpacity={0.85}
          >
            <Text style={styles.aiButtonText}>
              Explore AI Help
            </Text>

            <Ionicons
              name="arrow-forward"
              size={18}
              color={PURPLE}
            />
          </TouchableOpacity>
        </View>

        {/* SUPPORT */}

        <View style={styles.supportCard}>
          <View style={styles.supportIcon}>
            <Ionicons
              name="headset-outline"
              size={23}
              color={PINK}
            />
          </View>

          <View style={styles.supportContent}>
            <Text style={styles.supportTitle}>
              Need assistance?
            </Text>

            <Text style={styles.supportDescription}>
              Visit the VYNIX Help Centre for support information.
            </Text>

            <TouchableOpacity
              onPress={handleContact}
              style={styles.helpButton}
              activeOpacity={0.7}
            >
              <Text style={styles.helpButtonText}>
                Visit Help Centre
              </Text>

              <Ionicons
                name="chevron-forward"
                size={17}
                color={PINK}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* FOOTER */}

        <View style={styles.footer}>
          <Text style={styles.footerBrand}>VYNIX</Text>

          <Text style={styles.footerTagline}>
            Redefining the Digital World.
          </Text>

          <Text style={styles.copyright}>
            Made for a connected world.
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
    borderBottomWidth: 1,
    borderBottomColor: '#F1F1F1',
  },

  backButton: {
    width: 38,
    height: 38,
    justifyContent: 'center',
  },

  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111111',
  },

  headerSpacer: {
    width: 38,
  },

  content: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },

  brandSection: {
    alignItems: 'center',
    paddingTop: 38,
    paddingBottom: 35,
  },

  logoContainer: {
    width: 76,
    height: 76,
    borderRadius: 24,
    backgroundColor: PURPLE,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#F3D7EA',
  },

  logoText: {
    fontSize: 47,
    fontWeight: '900',
    color: '#FFFFFF',
  },

  brandName: {
    fontSize: 30,
    fontWeight: '900',
    letterSpacing: 4,
    color: '#111111',
    marginTop: 14,
  },

  tagline: {
    fontSize: 13,
    color: '#888888',
    marginTop: 6,
  },

  versionBadge: {
    marginTop: 17,
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: '#FCE7F3',
  },

  versionText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    color: PINK,
  },

  section: {
    marginBottom: 28,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#151515',
  },

  bodyText: {
    fontSize: 14,
    lineHeight: 23,
    color: '#666666',
    marginTop: 12,
  },

  sectionSubtitle: {
    fontSize: 13,
    lineHeight: 20,
    color: '#888888',
    marginTop: 7,
    marginBottom: 18,
  },

  missionCard: {
    padding: 21,
    borderRadius: 16,
    backgroundColor: '#F7F5FF',
    marginBottom: 30,
  },

  missionIcon: {
    width: 45,
    height: 45,
    borderRadius: 13,
    backgroundColor: '#EDE9FE',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },

  missionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#171717',
  },

  missionDescription: {
    fontSize: 13,
    lineHeight: 21,
    color: '#666666',
    marginTop: 8,
  },

  featureRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 22,
  },

  featureIcon: {
    width: 46,
    height: 46,
    borderRadius: 13,
    backgroundColor: '#FFF1F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },

  featureContent: {
    flex: 1,
    paddingTop: 2,
  },

  featureTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#222222',
  },

  featureDescription: {
    fontSize: 12,
    lineHeight: 19,
    color: '#888888',
    marginTop: 5,
  },

  aiCard: {
    backgroundColor: '#21153A',
    borderRadius: 18,
    padding: 20,
    marginBottom: 25,
  },

  aiTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  aiIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: '#56327C',
    alignItems: 'center',
    justifyContent: 'center',
  },

  aiStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#35254B',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#C084FC',
    marginRight: 6,
  },

  aiStatusText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#E9D5FF',
    letterSpacing: 0.5,
  },

  aiTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: '#FFFFFF',
    marginTop: 20,
  },

  aiDescription: {
    fontSize: 13,
    lineHeight: 21,
    color: '#D2C9E0',
    marginTop: 9,
  },

  aiDivider: {
    height: 1,
    backgroundColor: '#49365F',
    marginVertical: 17,
  },

  aiBenefit: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 9,
  },

  aiBenefitText: {
    fontSize: 12,
    color: '#F3E8FF',
  },

  aiButton: {
    height: 49,
    borderRadius: 11,
    backgroundColor: '#FFFFFF',
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 9,
  },

  aiButtonText: {
    fontSize: 14,
    fontWeight: '800',
    color: PURPLE,
  },

  supportCard: {
    flexDirection: 'row',
    padding: 17,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    marginBottom: 28,
  },

  supportIcon: {
    width: 43,
    height: 43,
    borderRadius: 12,
    backgroundColor: '#FFF1F7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 13,
  },

  supportContent: {
    flex: 1,
  },

  supportTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#222222',
  },

  supportDescription: {
    fontSize: 12,
    lineHeight: 19,
    color: '#888888',
    marginTop: 5,
  },

  helpButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    gap: 5,
  },

  helpButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: PINK,
  },

  footer: {
    alignItems: 'center',
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#F1F1F1',
  },

  footerBrand: {
    fontSize: 19,
    fontWeight: '900',
    letterSpacing: 3,
    color: '#222222',
  },

  footerTagline: {
    fontSize: 12,
    color: '#888888',
    marginTop: 6,
  },

  copyright: {
    fontSize: 11,
    color: '#AAAAAA',
    marginTop: 15,
  },
});