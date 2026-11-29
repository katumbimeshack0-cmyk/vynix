
import React, { useState } from 'react';
import * as DocumentPicker from 'expo-document-picker';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  StatusBar,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type AccountType = 'Individual' | 'Business' | 'Organization';

type InputFieldProps = {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (value: string) => void;
  keyboardType?: 'default' | 'email-address' | 'phone-pad' | 'url';
  multiline?: boolean;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
};

type RequirementRowProps = {
  title: string;
  description: string;
  checked: boolean;
  onPress: () => void;
};

type SectionHeaderProps = {
  title: string;
  subtitle?: string;
};

const PINK = '#EC4899';
const PALE_PINK = '#FCE7F3';
const BLACK = '#111111';
const GREY = '#777777';
const BORDER = '#EEEEEE';
const WHITE = '#FFFFFF';

const REQUIREMENT_ITEMS = [
  {
    title: 'Authentic identity',
    description:
      'My account represents a real individual, legally registered business or genuine organisation, and the information provided is accurate.',
  },
  {
    title: 'Unique account',
    description:
      'My account is the authentic presence of the person or organisation represented. It does not impersonate another person or organisation.',
  },
  {
    title: 'Active account',
    description:
      'I have logged into and actively used my VYNIX account within the last six months.',
  },
  {
    title: 'Complete public profile',
    description:
      'My account is public and has a profile photo, display name, biography and at least one public post.',
  },
  {
    title: 'Notability and public recognition',
    description:
      'I can provide at least two credible, independent media publications that establish public recognition of the person or organisation.',
  },
  {
    title: 'Good standing',
    description:
      'My account follows VYNIX Community Guidelines and Terms of Service.',
  },
  {
    title: 'Account security',
    description:
      'My email address is verified and two-step verification is enabled to protect my account.',
  },
];

function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {subtitle ? (
        <Text style={styles.sectionSubtitle}>{subtitle}</Text>
      ) : null}
    </View>
  );
}

function InputField({
  label,
  placeholder,
  value,
  onChangeText,
  keyboardType = 'default',
  multiline = false,
  autoCapitalize = 'none',
}: InputFieldProps) {
  return (
    <View style={styles.inputGroup}>
      <Text style={styles.inputLabel}>{label}</Text>
      <TextInput
        style={[styles.input, multiline && styles.multilineInput]}
        placeholder={placeholder}
        placeholderTextColor="#A0A0A0"
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        autoCorrect={false}
        multiline={multiline}
        textAlignVertical={multiline ? 'top' : 'center'}
      />
    </View>
  );
}

function RequirementRow({
  title,
  description,
  checked,
  onPress,
}: RequirementRowProps) {
  return (
    <TouchableOpacity
      style={styles.requirementRow}
      onPress={onPress}
      activeOpacity={0.75}
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
    >
      <View style={[styles.checkbox, checked && styles.checkboxActive]}>
        {checked ? (
          <Ionicons name="checkmark" size={16} color={WHITE} />
        ) : null}
      </View>

      <View style={styles.requirementText}>
        <Text style={styles.requirementTitle}>{title}</Text>
        <Text style={styles.requirementDescription}>{description}</Text>
      </View>
    </TouchableOpacity>
  );
}

export default function VerificationScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [accountType, setAccountType] =
    useState<AccountType>('Individual');

  const [fullName, setFullName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [identityNumber, setIdentityNumber] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [businessWebsite, setBusinessWebsite] = useState('');
  const [articleOne, setArticleOne] = useState('');
  const [articleTwo, setArticleTwo] = useState('');
  const [articleThree, setArticleThree] = useState('');

  const [selectedDocuments, setSelectedDocuments] = useState<
    DocumentPicker.DocumentPickerAsset[]
  >([]);

  const [requirements, setRequirements] = useState<boolean[]>(
    REQUIREMENT_ITEMS.map(() => false),
  );

  const [showApplicationReview, setShowApplicationReview] = useState(false);

  const isBusinessAccount = accountType !== 'Individual';
  const confirmedRequirements = requirements.filter(Boolean).length;

  const toggleRequirement = (index: number) => {
    setRequirements((previous) =>
      previous.map((value, currentIndex) =>
        currentIndex === index ? !value : value,
      ),
    );
  };

  const pickDocuments = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['application/pdf', 'image/*'],
        multiple: true,
        copyToCacheDirectory: true,
      });

      if (result.canceled || !result.assets?.length) {
        return;
      }

      setSelectedDocuments((previous) => {
        const newDocuments = result.assets.filter(
          (asset) =>
            !previous.some((document) => document.uri === asset.uri),
        );

        if (newDocuments.length < result.assets.length) {
          Alert.alert(
            'Duplicate documents',
            'Some selected documents were already attached. They have not been added again.',
          );
        }

        return [...previous, ...newDocuments];
      });
    } catch {
      Alert.alert(
        'Document selection failed',
        'We could not open your documents. Please try again.',
      );
    }
  };

  const removeDocument = (uri: string) => {
    setSelectedDocuments((previous) =>
      previous.filter((document) => document.uri !== uri),
    );
  };

  const isValidMediaLink = (value: string) =>
    /^https?:\/\/\S+\.\S+/i.test(value.trim());

  const validateApplication = () => {
    if (!fullName.trim()) {
      Alert.alert('Required information', 'Enter your full legal name.');
      return false;
    }

    if (!username.trim()) {
      Alert.alert('Required information', 'Enter your VYNIX username.');
      return false;
    }

    if (!email.trim()) {
      Alert.alert('Required information', 'Enter your email address.');
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      Alert.alert('Invalid email', 'Enter a valid email address.');
      return false;
    }

    if (!phone.trim()) {
      Alert.alert('Required information', 'Enter your phone number.');
      return false;
    }

    const phoneDigits = phone.replace(/\D/g, '');

    if (phoneDigits.length < 8 || phoneDigits.length > 15) {
      Alert.alert(
        'Invalid phone number',
        'Enter a valid phone number, including the country code where possible.',
      );
      return false;
    }

    if (!identityNumber.trim()) {
      Alert.alert(
        'Required information',
        isBusinessAccount
          ? 'Enter your registration number.'
          : 'Enter your ID or passport reference.',
      );
      return false;
    }

    if (isBusinessAccount) {
      if (!businessName.trim()) {
        Alert.alert(
          'Required information',
          'Enter your registered business or organisation name.',
        );
        return false;
      }

      if (!businessWebsite.trim()) {
        Alert.alert(
          'Required information',
          'Enter your official website.',
        );
        return false;
      }

      if (!isValidMediaLink(businessWebsite)) {
        Alert.alert(
          'Invalid website',
          'Enter a valid website address starting with https:// or http://.',
        );
        return false;
      }
    }

    if (selectedDocuments.length === 0) {
      Alert.alert(
        'Identity documents required',
        accountType === 'Individual'
          ? 'Please attach your National ID or passport.'
          : accountType === 'Business'
            ? 'Please attach your business registration certificate.'
            : 'Please attach your organisation registration documents.',
      );
      return false;
    }

    if (requirements.some((item) => !item)) {
      Alert.alert(
        'Eligibility checklist',
        'Please review and confirm every requirement before continuing.',
      );
      return false;
    }

    if (!articleOne.trim() || !articleTwo.trim()) {
      Alert.alert(
        'Media evidence required',
        'Provide at least two links to independent news publications.',
      );
      return false;
    }

    if (!isValidMediaLink(articleOne) || !isValidMediaLink(articleTwo)) {
      Alert.alert(
        'Invalid media links',
        'Both media evidence links must be valid website URLs starting with https:// or http://.',
      );
      return false;
    }

    if (articleThree.trim() && !isValidMediaLink(articleThree)) {
      Alert.alert(
        'Invalid media link',
        'Your third media link must be a valid website URL.',
      );
      return false;
    }

    return true;
  };

  const submitApplication = () => {
    if (!validateApplication()) {
      return;
    }

    setShowApplicationReview(true);
  };

  const confirmReview = () => {
    Alert.alert(
      'Submission not available yet',
      'Your application has been reviewed on this device, but secure submission and payment are not connected yet. No application has been submitted and no payment has been taken.',
      [{ text: 'OK' }],
    );
  };

  const personalInformationComplete =
    Boolean(fullName.trim()) &&
    Boolean(username.trim()) &&
    Boolean(email.trim()) &&
    Boolean(phone.trim()) &&
    Boolean(identityNumber.trim()) &&
    (!isBusinessAccount ||
      (Boolean(businessName.trim()) && Boolean(businessWebsite.trim())));

  const readinessItems = [
    {
      label: 'Personal information',
      value: personalInformationComplete ? 'Complete' : 'Incomplete',
      complete: personalInformationComplete,
    },
    {
      label: 'Eligibility requirements',
      value: `${confirmedRequirements}/${requirements.length} confirmed`,
      complete: requirements.every(Boolean),
    },
    {
      label: 'Supporting documents',
      value: `${selectedDocuments.length} attached`,
      complete: selectedDocuments.length > 0,
    },
    {
      label: 'Media evidence',
      value:
        articleOne.trim() && articleTwo.trim()
          ? 'Provided'
          : 'Incomplete',
      complete: Boolean(articleOne.trim() && articleTwo.trim()),
    },
    {
      label: 'Payment',
      value: 'Not connected',
      complete: false,
    },
    {
      label: 'Verification status',
      value: 'Awaiting secure submission',
      complete: false,
    },
  ];

  const renderReviewScreen = () => (
    <View style={styles.content}>
      <View style={styles.reviewBanner}>
        <View style={styles.reviewIcon}>
          <Ionicons name="document-text-outline" size={27} color={PINK} />
        </View>
        <Text style={styles.reviewTitle}>Review your application</Text>
        <Text style={styles.reviewSubtitle}>
          Check the information below before proceeding.
        </Text>
      </View>

      <View style={styles.reviewCard}>
        <Text style={styles.cardTitle}>Application readiness</Text>

        {readinessItems.map((item, index) => (
          <View
            key={item.label}
            style={[
              styles.readinessRow,
              index === readinessItems.length - 1 &&
                styles.lastReadinessRow,
            ]}
          >
            <Text style={styles.readinessLabel}>{item.label}</Text>
            <Text
              style={[
                styles.readinessValue,
                item.complete ? styles.statusComplete : styles.statusPending,
              ]}
            >
              {item.value}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.reviewCard}>
        <Text style={styles.cardTitle}>Account information</Text>
        <ReviewDetail label="Account type" value={accountType} />
        <ReviewDetail label="Full name" value={fullName} />
        <ReviewDetail label="VYNIX username" value={`@${username}`} />
        <ReviewDetail label="Email address" value={email} />
        <ReviewDetail label="Phone number" value={phone} />
        <ReviewDetail
          label={isBusinessAccount ? 'Registration number' : 'ID / passport reference'}
          value={identityNumber}
        />

        {isBusinessAccount ? (
          <>
            <ReviewDetail label="Registered name" value={businessName} />
            <ReviewDetail label="Official website" value={businessWebsite} />
          </>
        ) : null}
      </View>

      <View style={styles.reviewCard}>
        <Text style={styles.cardTitle}>Media evidence</Text>
        <ReviewDetail label="Publication 1" value={articleOne} />
        <ReviewDetail label="Publication 2" value={articleTwo} />
        {articleThree.trim() ? (
          <ReviewDetail label="Publication 3" value={articleThree} />
        ) : null}
      </View>

      <View style={styles.reviewCard}>
        <Text style={styles.cardTitle}>Supporting documents</Text>
        {selectedDocuments.map((document) => (
          <View key={document.uri} style={styles.reviewDocument}>
            <Ionicons
              name="document-attach-outline"
              size={19}
              color={PINK}
            />
            <Text style={styles.documentName} numberOfLines={2}>
              {document.name}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.feeCard}>
        <Text style={styles.cardTitle}>Verification application fee</Text>
        <View style={styles.feeRow}>
          <View>
            <Text style={styles.feeName}>Verification subscription</Text>
            <Text style={styles.feePeriod}>30 days</Text>
          </View>
          <Text style={styles.feeAmount}>KSh 499</Text>
        </View>
        <View style={styles.feeDivider} />
        <View style={styles.feeRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalAmount}>KSh 499</Text>
        </View>
        <Text style={styles.feeNotice}>
          Payment is not connected yet. This review does not charge you.
        </Text>
      </View>

      <View style={styles.noticeCard}>
        <Ionicons
          name="information-circle-outline"
          size={21}
          color={PINK}
        />
        <Text style={styles.noticeText}>
          Your application has not been submitted. Secure document upload,
          application submission and payment processing are not connected yet.
        </Text>
      </View>

      <TouchableOpacity
        style={styles.primaryButton}
        onPress={confirmReview}
        activeOpacity={0.85}
      >
        <Text style={styles.primaryButtonText}>Confirm Review</Text>
        <Ionicons name="arrow-forward" size={19} color={WHITE} />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={() => setShowApplicationReview(false)}
        activeOpacity={0.8}
      >
        <Ionicons name="arrow-back" size={18} color={PINK} />
        <Text style={styles.secondaryButtonText}>Back to Edit</Text>
      </TouchableOpacity>
    </View>
  );

  const renderApplicationForm = () => (
    <View style={styles.content}>
      <View style={styles.hero}>
        <View style={styles.heroIcon}>
          <Ionicons name="checkmark-circle-outline" size={34} color={PINK} />
        </View>
        <Text style={styles.heroTitle}>Get verified on VYNIX</Text>
        <Text style={styles.heroSubtitle}>
          Build trust and help people recognise your authentic presence.
        </Text>
      </View>

      <View style={styles.infoCard}>
        <View style={styles.infoHeading}>
          <Ionicons name="shield-checkmark-outline" size={21} color={PINK} />
          <Text style={styles.infoTitle}>Verification eligibility</Text>
        </View>
        <Text style={styles.infoDescription}>
          Review each requirement carefully. You must meet all requirements
          before continuing.
        </Text>
        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${(confirmedRequirements / requirements.length) * 100}%`,
              },
            ]}
          />
        </View>
        <Text style={styles.progressText}>
          {confirmedRequirements} of {requirements.length} requirements confirmed
        </Text>
      </View>

      <SectionHeader
        title="Eligibility checklist"
        subtitle="Tap each item to confirm that you meet the requirement."
      />

      <View style={styles.checklistCard}>
        {REQUIREMENT_ITEMS.map((item, index) => (
          <RequirementRow
            key={item.title}
            title={item.title}
            description={item.description}
            checked={requirements[index]}
            onPress={() => toggleRequirement(index)}
          />
        ))}
      </View>

      <SectionHeader
        title="Account information"
        subtitle="Choose the account type you are applying to verify."
      />

      <View style={styles.accountTypeContainer}>
        {(['Individual', 'Business', 'Organization'] as AccountType[]).map(
          (type) => {
            const selected = accountType === type;

            return (
              <TouchableOpacity
                key={type}
                style={[
                  styles.accountTypeButton,
                  selected && styles.accountTypeButtonSelected,
                ]}
                onPress={() => setAccountType(type)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.accountTypeText,
                    selected && styles.accountTypeTextSelected,
                  ]}
                >
                  {type}
                </Text>
              </TouchableOpacity>
            );
          },
        )}
      </View>

      <View style={styles.formCard}>
        <InputField
          label="Full legal name"
          placeholder="Enter your full name"
          value={fullName}
          onChangeText={setFullName}
          autoCapitalize="words"
        />

        <InputField
          label="VYNIX username"
          placeholder="Enter your username"
          value={username}
          onChangeText={setUsername}
        />

        <InputField
          label="Email address"
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <InputField
          label="Phone number"
          placeholder="Include your country code"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />

        <InputField
          label={isBusinessAccount ? 'Registration number' : 'ID / passport reference'}
          placeholder={
            isBusinessAccount
              ? 'Enter registration number'
              : 'Enter ID or passport reference'
          }
          value={identityNumber}
          onChangeText={setIdentityNumber}
        />

        {isBusinessAccount ? (
          <>
            <View style={styles.formDivider} />
            <Text style={styles.subsectionTitle}>
              {accountType} details
            </Text>

            <InputField
              label={
                accountType === 'Business'
                  ? 'Registered business name'
                  : 'Registered organisation name'
              }
              placeholder="Enter registered name"
              value={businessName}
              onChangeText={setBusinessName}
              autoCapitalize="words"
            />

            <InputField
              label="Official website"
              placeholder="https://example.com"
              value={businessWebsite}
              onChangeText={setBusinessWebsite}
              keyboardType="url"
            />
          </>
        ) : null}
      </View>

      <SectionHeader
        title="Media recognition"
        subtitle="Provide independent publications that establish public recognition."
      />

      <View style={styles.formCard}>
        <InputField
          label="Media publication 1"
          placeholder="https://news-website.com/article"
          value={articleOne}
          onChangeText={setArticleOne}
          keyboardType="url"
        />

        <InputField
          label="Media publication 2"
          placeholder="https://news-website.com/article"
          value={articleTwo}
          onChangeText={setArticleTwo}
          keyboardType="url"
        />

        <InputField
          label="Media publication 3 (optional)"
          placeholder="https://news-website.com/article"
          value={articleThree}
          onChangeText={setArticleThree}
          keyboardType="url"
        />
      </View>

      <SectionHeader
        title="Identity documents"
        subtitle={
          isBusinessAccount
            ? 'Attach your registration certificate and supporting documents.'
            : 'Attach a clear copy of your National ID or passport.'
        }
      />

      <View style={styles.documentCard}>
        <TouchableOpacity
          style={styles.uploadButton}
          onPress={pickDocuments}
          activeOpacity={0.8}
        >
          <View style={styles.uploadIcon}>
            <Ionicons name="cloud-upload-outline" size={25} color={PINK} />
          </View>
          <Text style={styles.uploadTitle}>Upload documents</Text>
          <Text style={styles.uploadSubtitle}>
            PDF or image files · Multiple files supported
          </Text>
        </TouchableOpacity>

        {selectedDocuments.length > 0 ? (
          <View style={styles.selectedDocuments}>
            <Text style={styles.selectedTitle}>
              Attached files ({selectedDocuments.length})
            </Text>

            {selectedDocuments.map((document) => (
              <View key={document.uri} style={styles.documentRow}>
                <Ionicons
                  name="document-text-outline"
                  size={21}
                  color={PINK}
                />
                <Text style={styles.documentName} numberOfLines={2}>
                  {document.name}
                </Text>
                <TouchableOpacity
                  onPress={() => removeDocument(document.uri)}
                  style={styles.removeButton}
                  accessibilityLabel={`Remove ${document.name}`}
                >
                  <Ionicons
                    name="close-circle-outline"
                    size={22}
                    color="#888888"
                  />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        ) : null}

        <Text style={styles.documentDisclaimer}>
          Selected documents are currently kept on your device or app cache.
          Secure upload to VYNIX is not connected yet.
        </Text>
      </View>

      <SectionHeader title="Subscription" />

      <View style={styles.feeCard}>
        <View style={styles.feeRow}>
          <View>
            <Text style={styles.feeName}>Verification subscription</Text>
            <Text style={styles.feePeriod}>30 days</Text>
          </View>
          <Text style={styles.feeAmount}>KSh 499</Text>
        </View>
        <View style={styles.feeDivider} />
        <View style={styles.feeRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalAmount}>KSh 499</Text>
        </View>
        <Text style={styles.feeNotice}>
          This is the displayed application fee. Payment is not connected and
          no money will be collected through this screen.
        </Text>
      </View>

      <View style={styles.noticeCard}>
        <Ionicons
          name="information-circle-outline"
          size={21}
          color={PINK}
        />
        <Text style={styles.noticeText}>
          Completing this form does not guarantee verification. Applications
          require review, and secure submission is not connected yet.
        </Text>
      </View>

      <TouchableOpacity
        style={styles.primaryButton}
        onPress={submitApplication}
        activeOpacity={0.85}
      >
        <Text style={styles.primaryButtonText}>Review Application</Text>
        <Ionicons name="arrow-forward" size={19} color={WHITE} />
      </TouchableOpacity>
    </View>
  );

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
        },
      ]}
    >
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
          activeOpacity={0.7}
          accessibilityLabel="Go back"
        >
          <Ionicons name="arrow-back" size={23} color={BLACK} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Verification</Text>

        <View style={styles.headerSpacer} />
      </View>

      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollContent}
        >
          {showApplicationReview
            ? renderReviewScreen()
            : renderApplicationForm()}
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

function ReviewDetail({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.reviewDetail}>
      <Text style={styles.reviewDetailLabel}>{label}</Text>
      <Text style={styles.reviewDetailValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: WHITE,
  },
  keyboardContainer: {
    flex: 1,
  },
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    backgroundColor: WHITE,
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
  },
  backButton: {
    width: 38,
    height: 38,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: BLACK,
  },
  headerSpacer: {
    width: 38,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  content: {
    paddingHorizontal: 18,
    paddingTop: 20,
  },
  hero: {
    alignItems: 'center',
    paddingVertical: 22,
    paddingHorizontal: 12,
  },
  heroIcon: {
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: PALE_PINK,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  heroTitle: {
    fontSize: 23,
    fontWeight: '800',
    color: BLACK,
    textAlign: 'center',
  },
  heroSubtitle: {
    fontSize: 14,
    lineHeight: 21,
    color: GREY,
    textAlign: 'center',
    marginTop: 8,
  },
  infoCard: {
    backgroundColor: '#FFF8FB',
    borderWidth: 1,
    borderColor: '#F5D5E5',
    borderRadius: 14,
    padding: 16,
    marginBottom: 25,
  },
  infoHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: BLACK,
  },
  infoDescription: {
    fontSize: 13,
    lineHeight: 19,
    color: GREY,
    marginTop: 9,
  },
  progressTrack: {
    height: 6,
    backgroundColor: '#F2DCE7',
    borderRadius: 5,
    overflow: 'hidden',
    marginTop: 15,
  },
  progressFill: {
    height: '100%',
    backgroundColor: PINK,
    borderRadius: 5,
  },
  progressText: {
    fontSize: 12,
    color: GREY,
    marginTop: 8,
  },
  sectionHeader: {
    marginTop: 21,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: BLACK,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: GREY,
    lineHeight: 19,
    marginTop: 5,
  },
  checklistCard: {
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 13,
    paddingHorizontal: 14,
  },
  requirementRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#BBBBBB',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    marginTop: 1,
  },
  checkboxActive: {
    backgroundColor: PINK,
    borderColor: PINK,
  },
  requirementText: {
    flex: 1,
  },
  requirementTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: BLACK,
  },
  requirementDescription: {
    fontSize: 12,
    lineHeight: 18,
    color: GREY,
    marginTop: 5,
  },
  accountTypeContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  accountTypeButton: {
    flex: 1,
    minHeight: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: WHITE,
    paddingHorizontal: 5,
  },
  accountTypeButtonSelected: {
    backgroundColor: PALE_PINK,
    borderColor: PINK,
  },
  accountTypeText: {
    fontSize: 12,
    fontWeight: '600',
    color: GREY,
  },
  accountTypeTextSelected: {
    color: PINK,
    fontWeight: '800',
  },
  formCard: {
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 13,
    padding: 15,
  },
  inputGroup: {
    marginBottom: 17,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: BLACK,
    marginBottom: 8,
  },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 9,
    paddingHorizontal: 13,
    fontSize: 14,
    color: BLACK,
    backgroundColor: WHITE,
  },
  multilineInput: {
    minHeight: 90,
    paddingTop: 12,
  },
  formDivider: {
    height: 1,
    backgroundColor: BORDER,
    marginBottom: 16,
  },
  subsectionTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: BLACK,
    marginBottom: 15,
  },
  documentCard: {
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 13,
    padding: 15,
  },
  uploadButton: {
    alignItems: 'center',
    paddingVertical: 19,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#E9A6C7',
    borderRadius: 11,
    backgroundColor: '#FFFAFC',
  },
  uploadIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: PALE_PINK,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  uploadTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: BLACK,
  },
  uploadSubtitle: {
    fontSize: 11,
    color: GREY,
    marginTop: 5,
  },
  selectedDocuments: {
    marginTop: 17,
  },
  selectedTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: BLACK,
    marginBottom: 8,
  },
  documentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
    gap: 10,
  },
  documentName: {
    flex: 1,
    fontSize: 12,
    color: BLACK,
    lineHeight: 17,
  },
  removeButton: {
    padding: 4,
  },
  documentDisclaimer: {
    fontSize: 11,
    color: GREY,
    lineHeight: 17,
    marginTop: 13,
  },
  feeCard: {
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 13,
    padding: 16,
    marginTop: 5,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: BLACK,
    marginBottom: 14,
  },
  feeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  feeName: {
    fontSize: 13,
    fontWeight: '700',
    color: BLACK,
  },
  feePeriod: {
    fontSize: 12,
    color: GREY,
    marginTop: 4,
  },
  feeAmount: {
    fontSize: 17,
    fontWeight: '800',
    color: PINK,
  },
  feeDivider: {
    height: 1,
    backgroundColor: BORDER,
    marginVertical: 14,
  },
  totalLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: BLACK,
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: '800',
    color: BLACK,
  },
  feeNotice: {
    fontSize: 11,
    color: GREY,
    lineHeight: 17,
    marginTop: 12,
  },
  noticeCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    backgroundColor: '#FFF8FB',
    borderWidth: 1,
    borderColor: '#F5D5E5',
    borderRadius: 11,
    padding: 13,
    marginTop: 16,
  },
  noticeText: {
    flex: 1,
    fontSize: 12,
    color: '#555555',
    lineHeight: 18,
  },
  primaryButton: {
    minHeight: 52,
    borderRadius: 11,
    backgroundColor: PINK,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginTop: 21,
  },
  primaryButtonText: {
    color: WHITE,
    fontSize: 15,
    fontWeight: '800',
  },
  secondaryButton: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 9,
    marginBottom: 20,
  },
  secondaryButtonText: {
    color: PINK,
    fontSize: 14,
    fontWeight: '700',
  },
  reviewBanner: {
    alignItems: 'center',
    paddingVertical: 12,
    marginBottom: 16,
  },
  reviewIcon: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: PALE_PINK,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  reviewTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: BLACK,
  },
  reviewSubtitle: {
    fontSize: 13,
    color: GREY,
    marginTop: 6,
    textAlign: 'center',
  },
  reviewCard: {
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 13,
    padding: 15,
    marginBottom: 13,
  },
  readinessRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
  },
  lastReadinessRow: {
    borderBottomWidth: 0,
  },
  readinessLabel: {
    flex: 1,
    fontSize: 12,
    color: '#555555',
  },
  readinessValue: {
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'right',
  },
  statusComplete: {
    color: '#15803D',
  },
  statusPending: {
    color: '#B7791F',
  },
  reviewDetail: {
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
  },
  reviewDetailLabel: {
    fontSize: 11,
    color: GREY,
    marginBottom: 4,
  },
  reviewDetailValue: {
    fontSize: 13,
    color: BLACK,
    lineHeight: 19,
  },
  reviewDocument: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: BORDER,
  },
});
