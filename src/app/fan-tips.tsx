
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Pressable,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

const eligibilityRequirements = [
  {
    id: 'followers',
    icon: 'people-outline' as const,
    title: '2,000 followers',
    description: 'Your account must have at least 2,000 followers.',
    detail:
      'You need a minimum of 2,000 followers on your VYNIX creator account before applying for Fan Tips.',
  },
  {
    id: 'account-age',
    icon: 'calendar-outline' as const,
    title: '6 months account age',
    description: 'Your VYNIX account must be at least 6 months old.',
    detail:
      'Your account must have been registered on VYNIX for at least six months. Account age will be checked using your account creation date.',
  },
  {
    id: 'video-views',
    icon: 'eye-outline' as const,
    title: '20,000 views on one video',
    description: 'At least one of your videos must reach 20,000 views.',
    detail:
      'The requirement is 20,000 views on a single video. Views from multiple videos cannot be combined to meet this requirement.',
  },
];

const howItWorks = [
  {
    icon: 'document-text-outline' as const,
    title: 'Apply for Fan Tips',
    description:
      'Review the eligibility requirements and submit your application when eligible.',
    detail:
      'VYNIX will verify your followers, account age and video views before approving access.',
  },
  {
    icon: 'videocam-outline' as const,
    title: 'Activate on your videos',
    description:
      'After approval, Fan Tips becomes available on your eligible videos.',
    detail:
      'Once activated, the Fan Tips coin button is intended to appear on eligible videos in the Home Feed immediately after you share them.',
  },
  {
    icon: 'heart-outline' as const,
    title: 'Receive fan support',
    description:
      'Fans can select VYNIX Coins and send you a tip.',
    detail:
      'Fans choose a coin amount and confirm their tip. Real coin transfers and creator earnings will be handled through the VYNIX backend.',
  },
];

export default function FanTipsScreen() {
  const router = useRouter();

  const [selectedDetail, setSelectedDetail] = useState<{
    title: string;
    description: string;
    icon: string;
  } | null>(null);

  const [applicationVisible, setApplicationVisible] = useState(false);

  const openDetail = (
    title: string,
    description: string,
    icon: string
  ) => {
    setSelectedDetail({ title, description, icon });
  };

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={['top', 'bottom']}
    >
      <StatusBar style="dark" />

      <View style={styles.container}>
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
            activeOpacity={0.7}
          >
            <Ionicons
              name="arrow-back"
              size={23}
              color="#111111"
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Fan Tips</Text>

          <View style={styles.headerRight} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* HERO */}
          <View style={styles.hero}>
            <View style={styles.heroCoin}>
              <View style={styles.coinOuter}>
                <View style={styles.coinInner}>
                  <Text style={styles.coinV}>V</Text>
                </View>
              </View>

              <View style={styles.heartBadge}>
                <Ionicons
                  name="heart"
                  size={14}
                  color="#FFFFFF"
                />
              </View>
            </View>

            <Text style={styles.heroTitle}>
              Turn appreciation into support.
            </Text>

            <Text style={styles.heroDescription}>
              Let your fans show love for your creativity by
              sending you VYNIX Coins directly from your videos.
            </Text>

            <View style={styles.heroPill}>
              <View style={styles.pinkDot} />
              <Text style={styles.heroPillText}>
                CREATOR MONETIZATION
              </Text>
            </View>
          </View>

          {/* ELIGIBILITY */}
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>
                Creator eligibility
              </Text>
              <Text style={styles.sectionSubtitle}>
                Meet all three requirements to apply.
              </Text>
            </View>

            <View style={styles.requiredBadge}>
              <Text style={styles.requiredText}>REQUIRED</Text>
            </View>
          </View>

          <View style={styles.requirementsCard}>
            {eligibilityRequirements.map((item, index) => (
              <TouchableOpacity
                key={item.id}
                style={[
                  styles.requirementRow,
                  index !== eligibilityRequirements.length - 1 &&
                    styles.rowDivider,
                ]}
                activeOpacity={0.75}
                onPress={() =>
                  openDetail(
                    item.title,
                    item.detail,
                    item.icon
                  )
                }
              >
                <View style={styles.requirementIcon}>
                  <Ionicons
                    name={item.icon}
                    size={23}
                    color="#EC4899"
                  />
                </View>

                <View style={styles.requirementContent}>
                  <Text style={styles.requirementTitle}>
                    {item.title}
                  </Text>

                  <Text style={styles.requirementDescription}>
                    {item.description}
                  </Text>
                </View>

                <Ionicons
                  name="chevron-forward"
                  size={19}
                  color="#B0B0B0"
                />
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.importantNote}>
            <Ionicons
              name="information-circle"
              size={21}
              color="#C18B28"
            />

            <Text style={styles.importantNoteText}>
              All three requirements must be met. The 20,000
              views must come from at least one individual video,
              not a combined total across several videos.
            </Text>
          </View>

          {/* APPLICATION */}
          <View style={styles.applicationCard}>
            <View style={styles.applicationTop}>
              <View style={styles.applicationIcon}>
                <Ionicons
                  name="shield-checkmark-outline"
                  size={25}
                  color="#EC4899"
                />
              </View>

              <View style={styles.applicationHeading}>
                <Text style={styles.applicationTitle}>
                  Ready to apply?
                </Text>

                <Text style={styles.applicationDescription}>
                  Check your eligibility before starting your
                  Fan Tips application.
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.applyButton}
              activeOpacity={0.85}
              onPress={() => setApplicationVisible(true)}
            >
              <Text style={styles.applyButtonText}>
                Check eligibility & apply
              </Text>

              <Ionicons
                name="arrow-forward"
                size={19}
                color="#FFFFFF"
              />
            </TouchableOpacity>

            <Text style={styles.applicationFootnote}>
              Approval is subject to VYNIX eligibility verification.
            </Text>
          </View>

          {/* HOW IT WORKS */}
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>
                How Fan Tips work
              </Text>

              <Text style={styles.sectionSubtitle}>
                From application to creator support.
              </Text>
            </View>
          </View>

          <View style={styles.stepsCard}>
            {howItWorks.map((step, index) => (
              <TouchableOpacity
                key={step.title}
                style={[
                  styles.stepRow,
                  index !== howItWorks.length - 1 &&
                    styles.stepDivider,
                ]}
                activeOpacity={0.75}
                onPress={() =>
                  openDetail(
                    step.title,
                    step.detail,
                    step.icon
                  )
                }
              >
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>
                    {index + 1}
                  </Text>
                </View>

                <View style={styles.stepIcon}>
                  <Ionicons
                    name={step.icon}
                    size={23}
                    color="#D49D36"
                  />
                </View>

                <View style={styles.stepContent}>
                  <Text style={styles.stepTitle}>
                    {step.title}
                  </Text>

                  <Text style={styles.stepDescription}>
                    {step.description}
                  </Text>
                </View>

                <Ionicons
                  name="chevron-forward"
                  size={18}
                  color="#AAAAAA"
                />
              </TouchableOpacity>
            ))}
          </View>

          {/* COIN INFORMATION */}
          <View style={styles.coinInfoCard}>
            <View style={styles.mediumCoin}>
              <View style={styles.mediumCoinInner}>
                <Text style={styles.mediumCoinLetter}>V</Text>
              </View>
            </View>

            <View style={styles.coinInfoContent}>
              <Text style={styles.coinInfoTitle}>
                Powered by VYNIX Coins
              </Text>

              <Text style={styles.coinInfoDescription}>
                Fans use Coins to support creators. Creator
                earnings and fan Coin balances are separate
                and will be managed through the VYNIX wallet
                system.
              </Text>
            </View>
          </View>

          {/* FOOTER */}
          <View style={styles.footerNote}>
            <Ionicons
              name="lock-closed-outline"
              size={15}
              color="#999999"
            />

            <Text style={styles.footerNoteText}>
              Your eligibility and application status will be
              verified by VYNIX.
            </Text>
          </View>

          <View style={{ height: 25 }} />
        </ScrollView>

        {/* DETAIL MODAL */}
        <Modal
          visible={selectedDetail !== null}
          transparent
          animationType="fade"
          onRequestClose={() => setSelectedDetail(null)}
        >
          <View style={styles.modalOverlay}>
            <Pressable
              style={StyleSheet.absoluteFill}
              onPress={() => setSelectedDetail(null)}
            />

            <View style={styles.detailModal}>
              <TouchableOpacity
                style={styles.modalClose}
                onPress={() => setSelectedDetail(null)}
              >
                <Ionicons
                  name="close"
                  size={23}
                  color="#555555"
                />
              </TouchableOpacity>

              <View style={styles.detailIcon}>
                <Ionicons
                  name={
                    (selectedDetail?.icon ||
                      'information-circle-outline') as any
                  }
                  size={31}
                  color="#D49D36"
                />
              </View>

              <Text style={styles.modalTitle}>
                {selectedDetail?.title}
              </Text>

              <Text style={styles.modalDescription}>
                {selectedDetail?.description}
              </Text>

              <TouchableOpacity
                style={styles.modalButton}
                onPress={() => setSelectedDetail(null)}
              >
                <Text style={styles.modalButtonText}>
                  Got it
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        {/* APPLICATION PREVIEW */}
        <Modal
          visible={applicationVisible}
          transparent
          animationType="slide"
          onRequestClose={() => setApplicationVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <Pressable
              style={StyleSheet.absoluteFill}
              onPress={() => setApplicationVisible(false)}
            />

            <View style={styles.applicationModal}>
              <View style={styles.modalHandle} />

              <TouchableOpacity
                style={styles.applicationModalClose}
                onPress={() => setApplicationVisible(false)}
              >
                <Ionicons
                  name="close"
                  size={24}
                  color="#555555"
                />
              </TouchableOpacity>

              <View style={styles.applicationModalIcon}>
                <Ionicons
                  name="ribbon-outline"
                  size={32}
                  color="#EC4899"
                />
              </View>

              <Text style={styles.modalTitle}>
                Fan Tips application
              </Text>

              <Text style={styles.modalDescription}>
                Before applying, make sure your account meets
                every eligibility requirement.
              </Text>

              {eligibilityRequirements.map((item) => (
                <View
                  key={item.id}
                  style={styles.modalRequirement}
                >
                  <Ionicons
                    name="checkmark-circle-outline"
                    size={21}
                    color="#D49D36"
                  />

                  <Text style={styles.modalRequirementText}>
                    {item.title}
                  </Text>
                </View>
              ))}

              <View style={styles.backendNotice}>
                <Ionicons
                  name="information-circle-outline"
                  size={19}
                  color="#C18B28"
                />

                <Text style={styles.backendNoticeText}>
                  Application submission and automatic
                  eligibility verification will be activated
                  when the VYNIX backend is connected.
                  No application has been submitted yet.
                </Text>
              </View>

              <TouchableOpacity
                style={styles.modalButton}
                onPress={() => setApplicationVisible(false)}
              >
                <Text style={styles.modalButtonText}>
                  Understood
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    height: 58,
    paddingHorizontal: 17,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F1F1',
  },
  backButton: {
    width: 38,
    height: 42,
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111111',
  },
  headerRight: {
    width: 38,
  },
  scrollContent: {
    paddingBottom: 10,
  },
  hero: {
    alignItems: 'center',
    paddingHorizontal: 25,
    paddingTop: 28,
    paddingBottom: 27,
  },
  heroCoin: {
    width: 91,
    height: 91,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    marginBottom: 19,
  },
  coinOuter: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: '#F9E6A9',
    borderWidth: 2,
    borderColor: '#D5A23E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  coinInner: {
    width: 62,
    height: 62,
    borderRadius: 31,
    borderWidth: 2,
    borderColor: '#E9C66F',
    backgroundColor: '#F5D98B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  coinV: {
    fontSize: 31,
    fontWeight: '900',
    color: '#94651C',
  },
  heartBadge: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#EC4899',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroTitle: {
    color: '#111111',
    fontSize: 25,
    lineHeight: 32,
    fontWeight: '900',
    textAlign: 'center',
  },
  heroDescription: {
    color: '#777777',
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
    marginTop: 10,
    maxWidth: 320,
  },
  heroPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF0F7',
    borderRadius: 20,
    paddingHorizontal: 13,
    paddingVertical: 8,
    marginTop: 18,
  },
  pinkDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#EC4899',
    marginRight: 7,
  },
  heroPillText: {
    color: '#C52E79',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  sectionHeader: {
    marginHorizontal: 19,
    marginTop: 12,
    marginBottom: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    color: '#171717',
    fontSize: 18,
    fontWeight: '800',
  },
  sectionSubtitle: {
    color: '#888888',
    fontSize: 12,
    marginTop: 5,
  },
  requiredBadge: {
    backgroundColor: '#FFF0F7',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  requiredText: {
    color: '#C52E79',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  requirementsCard: {
    marginHorizontal: 17,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 16,
    paddingHorizontal: 15,
  },
  requirementRow: {
    minHeight: 88,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
  },
  rowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  requirementIcon: {
    width: 46,
    height: 46,
    borderRadius: 13,
    backgroundColor: '#FFF1F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  requirementContent: {
    flex: 1,
    marginLeft: 13,
    marginRight: 8,
  },
  requirementTitle: {
    color: '#171717',
    fontSize: 14,
    fontWeight: '800',
  },
  requirementDescription: {
    color: '#888888',
    fontSize: 11,
    lineHeight: 17,
    marginTop: 5,
  },
  importantNote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFFAF0',
    marginHorizontal: 19,
    marginTop: 13,
    padding: 13,
    borderRadius: 11,
  },
  importantNoteText: {
    flex: 1,
    color: '#80612B',
    fontSize: 11,
    lineHeight: 17,
    marginLeft: 9,
  },
  applicationCard: {
    marginHorizontal: 17,
    marginTop: 23,
    padding: 17,
    borderWidth: 1,
    borderColor: '#F0DCE7',
    borderRadius: 16,
    backgroundColor: '#FFFBFD',
  },
  applicationTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  applicationIcon: {
    width: 47,
    height: 47,
    borderRadius: 13,
    backgroundColor: '#FFF0F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  applicationHeading: {
    flex: 1,
    marginLeft: 12,
  },
  applicationTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#171717',
  },
  applicationDescription: {
    fontSize: 11,
    lineHeight: 17,
    color: '#888888',
    marginTop: 4,
  },
  applyButton: {
    height: 53,
    backgroundColor: '#EC4899',
    borderRadius: 12,
    marginTop: 19,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  applyButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  applicationFootnote: {
    color: '#999999',
    fontSize: 10,
    textAlign: 'center',
    marginTop: 11,
  },
  stepsCard: {
    marginHorizontal: 17,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 16,
    paddingHorizontal: 15,
  },
  stepRow: {
    minHeight: 93,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  stepDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  stepNumber: {
    width: 23,
    height: 23,
    borderRadius: 12,
    backgroundColor: '#FFF0F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepNumberText: {
    color: '#C52E79',
    fontSize: 11,
    fontWeight: '900',
  },
  stepIcon: {
    width: 43,
    height: 43,
    borderRadius: 12,
    backgroundColor: '#FFF8E9',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  stepContent: {
    flex: 1,
    marginLeft: 11,
    marginRight: 7,
  },
  stepTitle: {
    color: '#171717',
    fontSize: 13,
    fontWeight: '800',
  },
  stepDescription: {
    color: '#888888',
    fontSize: 11,
    lineHeight: 17,
    marginTop: 5,
  },
  coinInfoCard: {
    marginHorizontal: 17,
    marginTop: 21,
    padding: 16,
    borderRadius: 15,
    backgroundColor: '#FFFBF1',
    borderWidth: 1,
    borderColor: '#F1E3C4',
    flexDirection: 'row',
    alignItems: 'center',
  },
  mediumCoin: {
    width: 57,
    height: 57,
    borderRadius: 29,
    borderWidth: 2,
    borderColor: '#D5A23E',
    backgroundColor: '#F8E4A5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mediumCoinInner: {
    width: 43,
    height: 43,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: '#E3BC5E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mediumCoinLetter: {
    fontSize: 22,
    fontWeight: '900',
    color: '#94651C',
  },
  coinInfoContent: {
    flex: 1,
    marginLeft: 13,
  },
  coinInfoTitle: {
    color: '#674A1B',
    fontSize: 13,
    fontWeight: '800',
  },
  coinInfoDescription: {
    color: '#89764F',
    fontSize: 11,
    lineHeight: 17,
    marginTop: 5,
  },
  footerNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 22,
    marginTop: 21,
  },
  footerNoteText: {
    color: '#999999',
    fontSize: 10,
    marginLeft: 7,
    flexShrink: 1,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.48)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 23,
  },
  detailModal: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 21,
    padding: 23,
    alignItems: 'center',
  },
  modalClose: {
    alignSelf: 'flex-end',
    padding: 3,
  },
  detailIcon: {
    width: 65,
    height: 65,
    borderRadius: 19,
    backgroundColor: '#FFF7E7',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 5,
    marginBottom: 17,
  },
  modalTitle: {
    color: '#171717',
    fontSize: 20,
    fontWeight: '900',
    textAlign: 'center',
  },
  modalDescription: {
    color: '#777777',
    fontSize: 13,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 10,
  },
  modalButton: {
    height: 51,
    width: '100%',
    backgroundColor: '#EC4899',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 22,
  },
  modalButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  applicationModal: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 22,
    paddingTop: 13,
    paddingBottom: 25,
  },
  modalHandle: {
    width: 43,
    height: 5,
    borderRadius: 5,
    backgroundColor: '#D8D8D8',
    alignSelf: 'center',
    marginBottom: 13,
  },
  applicationModalClose: {
    position: 'absolute',
    right: 17,
    top: 17,
    zIndex: 2,
    padding: 5,
  },
  applicationModalIcon: {
    width: 61,
    height: 61,
    borderRadius: 18,
    backgroundColor: '#FFF0F7',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: 15,
    marginBottom: 15,
  },
  modalRequirement: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F1F1',
  },
  modalRequirementText: {
    color: '#333333',
    fontSize: 13,
    fontWeight: '700',
    marginLeft: 10,
  },
  backendNotice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFFAF0',
    padding: 12,
    borderRadius: 11,
    marginTop: 17,
  },
  backendNoticeText: {
    flex: 1,
    color: '#80612B',
    fontSize: 11,
    lineHeight: 17,
    marginLeft: 8,
  },
});