import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Alert,
  Image,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';

const PINK = '#EC4899';

const categories = [
  'Account',
  'Video & Upload',
  'Messages',
  'Wallet & Payments',
  'Live',
  'Other',
];

export default function ReportProblemScreen() {
  const router = useRouter();

  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [contact, setContact] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const pickScreenshot = async () => {
    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          'Permission required',
          'Allow photo access to attach a screenshot.'
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: false,
        quality: 0.8,
      });

      if (!result.canceled && result.assets.length > 0) {
        setImageUri(result.assets[0].uri);
      }
    } catch {
      Alert.alert('Unable to open gallery', 'Please try again.');
    }
  };

  const handleSubmit = () => {
    if (!category) {
      Alert.alert('Select a category', 'Choose the type of problem.');
      return;
    }

    if (description.trim().length < 10) {
      Alert.alert(
        'Add more details',
        'Please describe the problem in at least 10 characters.'
      );
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      Alert.alert(
        'Report prepared',
        'Your report details have been validated. The support submission service will be connected when the VYNIX backend is ready.',
        [
          {
            text: 'Done',
            onPress: () => router.back(),
          },
        ]
      );
    }, 500);
  };

  return (
    <View style={styles.container}>
     <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={23} color="#111111" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Report a problem</Text>

        <View style={styles.headerSpacer} />
      </View>

            <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.content}
      >
        <View style={styles.intro}>
          <View style={styles.introIcon}>
            <Ionicons
              name="chatbox-ellipses-outline"
              size={27}
              color={PINK}
            />
          </View>

          <Text style={styles.title}>We&apos;re here to help.</Text>

          <Text style={styles.subtitle}>
            Tell us what&apos;s happening and give us the details so we can
            understand the issue.
          </Text>
        </View>

        {/* CATEGORY */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What is the problem about?</Text>
          <Text style={styles.sectionSubtitle}>
            Select the category that best describes your issue.
          </Text>

          <View style={styles.categoryGrid}>
            {categories.map((item) => {
              const selected = category === item;

              return (
                <TouchableOpacity
                  key={item}
                  activeOpacity={0.75}
                  onPress={() => setCategory(item)}
                  style={[
                    styles.categoryItem,
                    selected && styles.categoryItemSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.categoryText,
                      selected && styles.categoryTextSelected,
                    ]}
                  >
                    {item}
                  </Text>

                  {selected && (
                    <Ionicons
                      name="checkmark-circle"
                      size={17}
                      color={PINK}
                    />
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* DESCRIPTION */}

        <View style={styles.section}>
          <View style={styles.labelRow}>
            <Text style={styles.sectionTitle}>Describe the problem</Text>
            <Text style={styles.required}>Required</Text>
          </View>

          <Text style={styles.sectionSubtitle}>
            Explain what happened and what you were trying to do.
          </Text>

          <View style={styles.descriptionBox}>
            <TextInput
              value={description}
              onChangeText={setDescription}
              placeholder="Tell us more about the issue..."
              placeholderTextColor="#A1A1AA"
              multiline
              maxLength={1000}
              textAlignVertical="top"
              style={styles.descriptionInput}
            />

            <Text style={styles.characterCount}>
              {description.length}/1000
            </Text>
          </View>
        </View>

        {/* SCREENSHOT */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Add a screenshot</Text>
          <Text style={styles.sectionSubtitle}>
            A screenshot can help us understand the problem faster.
          </Text>

          {imageUri ? (
            <View style={styles.imagePreviewContainer}>
              <Image
                source={{ uri: imageUri }}
                style={styles.imagePreview}
              />

              <TouchableOpacity
                style={styles.removeImage}
                onPress={() => setImageUri(null)}
                activeOpacity={0.8}
              >
                <Ionicons name="close" size={19} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.uploadBox}
              onPress={pickScreenshot}
              activeOpacity={0.75}
            >
              <View style={styles.uploadIcon}>
                <Ionicons
                  name="cloud-upload-outline"
                  size={25}
                  color={PINK}
                />
              </View>

              <Text style={styles.uploadTitle}>Upload screenshot</Text>
              <Text style={styles.uploadSubtitle}>
                Choose an image from your device
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* DEVICE INFORMATION */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Device information</Text>
          <Text style={styles.sectionSubtitle}>
            This information helps us investigate technical issues.
          </Text>

          <View style={styles.deviceCard}>
            <View style={styles.deviceRow}>
              <View style={styles.deviceIcon}>
                <Ionicons
                  name="phone-portrait-outline"
                  size={19}
                  color="#555555"
                />
              </View>

              <View style={styles.deviceDetails}>
                <Text style={styles.deviceLabel}>Platform</Text>
                <Text style={styles.deviceValue}>
                  {Platform.OS === 'android' ? 'Android' : 'iOS'}
                </Text>
              </View>
            </View>

            <View style={styles.deviceDivider} />

            <View style={styles.deviceRow}>
              <View style={styles.deviceIcon}>
                <Ionicons
                  name="code-slash-outline"
                  size={19}
                  color="#555555"
                />
              </View>

              <View style={styles.deviceDetails}>
                <Text style={styles.deviceLabel}>Operating system</Text>
                <Text style={styles.deviceValue}>
                  {String(Platform.Version)}
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* CONTACT */}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact information</Text>
          <Text style={styles.sectionSubtitle}>
            Optional. Add an email address where support can reach you.
          </Text>

          <View style={styles.contactInputContainer}>
            <Ionicons
              name="mail-outline"
              size={20}
              color="#888888"
            />

            <TextInput
              value={contact}
              onChangeText={setContact}
              placeholder="Email address"
              placeholderTextColor="#A1A1AA"
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.contactInput}
            />
          </View>
        </View>

        {/* SUBMIT */}

        <TouchableOpacity
          style={[
            styles.submitButton,
            loading && styles.submitButtonDisabled,
          ]}
          onPress={handleSubmit}
          disabled={loading}
          activeOpacity={0.85}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <>
              <Text style={styles.submitText}>Submit report</Text>
              <Ionicons
                name="arrow-forward"
                size={19}
                color="#FFFFFF"
              />
            </>
          )}
        </TouchableOpacity>

        <View style={styles.privacyNote}>
          <Ionicons
            name="shield-checkmark-outline"
            size={17}
            color="#888888"
          />

          <Text style={styles.privacyText}>
            Your information should only be used to help investigate your
            report.
          </Text>
        </View>

        <Text style={styles.footer}>VYNIX · Redefining the Digital World.</Text>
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
    paddingHorizontal: 18,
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

  intro: {
    alignItems: 'center',
    paddingTop: 30,
    paddingBottom: 30,
  },

  introIcon: {
    width: 58,
    height: 58,
    borderRadius: 19,
    backgroundColor: '#FCE7F3',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },

  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#111111',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 14,
    lineHeight: 21,
    color: '#777777',
    textAlign: 'center',
    marginTop: 9,
    maxWidth: 310,
  },

  section: {
    marginBottom: 28,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#171717',
  },

  sectionSubtitle: {
    fontSize: 13,
    lineHeight: 19,
    color: '#888888',
    marginTop: 6,
    marginBottom: 14,
  },

  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },

  categoryItem: {
    minHeight: 43,
    paddingHorizontal: 13,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },

  categoryItemSelected: {
    borderColor: PINK,
    backgroundColor: '#FFF5FA',
  },

  categoryText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#555555',
  },

  categoryTextSelected: {
    color: PINK,
  },

  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  required: {
    fontSize: 11,
    color: PINK,
    fontWeight: '700',
  },

  descriptionBox: {
    minHeight: 145,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    borderRadius: 12,
    padding: 13,
  },

  descriptionInput: {
    minHeight: 105,
    fontSize: 14,
    lineHeight: 21,
    color: '#222222',
    padding: 0,
  },

  characterCount: {
    fontSize: 11,
    color: '#999999',
    textAlign: 'right',
  },

  uploadBox: {
    minHeight: 145,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderStyle: 'dashed',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FCFCFC',
  },

  uploadIcon: {
    width: 47,
    height: 47,
    borderRadius: 15,
    backgroundColor: '#FCE7F3',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },

  uploadTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#222222',
  },

  uploadSubtitle: {
    fontSize: 12,
    color: '#999999',
    marginTop: 5,
  },

  imagePreviewContainer: {
    height: 190,
    borderRadius: 12,
    overflow: 'hidden',
    position: 'relative',
    backgroundColor: '#F5F5F5',
  },

  imagePreview: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  removeImage: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#222222CC',
    justifyContent: 'center',
    alignItems: 'center',
  },

  deviceCard: {
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 12,
    paddingHorizontal: 14,
  },

  deviceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
  },

  deviceIcon: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  deviceDetails: {
    flex: 1,
  },

  deviceLabel: {
    fontSize: 11,
    color: '#999999',
    marginBottom: 3,
  },

  deviceValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#222222',
  },

  deviceDivider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginLeft: 50,
  },

  contactInputContainer: {
    height: 51,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    borderRadius: 11,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },

  contactInput: {
    flex: 1,
    fontSize: 14,
    color: '#222222',
  },

  submitButton: {
    height: 54,
    borderRadius: 12,
    backgroundColor: PINK,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginTop: 2,
  },

  submitButtonDisabled: {
    opacity: 0.7,
  },

  submitText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  privacyNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    marginTop: 18,
  },

  privacyText: {
    flex: 1,
    fontSize: 11,
    lineHeight: 17,
    color: '#888888',
  },

  footer: {
    fontSize: 11,
    color: '#AAAAAA',
    textAlign: 'center',
    marginTop: 25,
  },
});