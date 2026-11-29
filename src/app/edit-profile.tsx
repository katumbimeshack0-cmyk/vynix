import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar,
  Alert,
  Image,
  ActivityIndicator,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';

const PROFILE_KEY = 'vynix_user_profile_v1';

type ProfileData = {
  displayName: string;
  username: string;
  bio: string;
  website: string;
  profileImage: string | null;
};

const defaultProfile: ProfileData = {
  displayName: '',
  username: '',
  bio: '',
  website: '',
  profileImage: null,
};

export default function EditProfileScreen() {
  const router = useRouter();

  const [displayName, setDisplayName] = useState('');
  const [username, setUsername] = useState('');
  const [bio, setBio] = useState('');
  const [website, setWebsite] = useState('');
  const [profileImage, setProfileImage] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // LOAD SAVED PROFILE

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const saved = await AsyncStorage.getItem(PROFILE_KEY);

        if (saved) {
          const profile: ProfileData = {
            ...defaultProfile,
            ...JSON.parse(saved),
          };

          setDisplayName(profile.displayName);
          setUsername(profile.username);
          setBio(profile.bio);
          setWebsite(profile.website);
          setProfileImage(profile.profileImage);
        }
      } catch {
        Alert.alert(
          'Unable to load profile',
          'Please try opening Edit Profile again.'
        );
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  // CHANGE PROFILE PHOTO

  const changePhoto = async () => {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        'Permission required',
        'Please allow VYNIX to access your photos.'
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      setProfileImage(result.assets[0].uri);
    }
  };

  // SAVE PROFILE

  const handleSave = async () => {
    const cleanName = displayName.trim();
    const cleanUsername = username
      .trim()
      .replace(/^@/, '')
      .toLowerCase();

    if (!cleanName) {
      Alert.alert(
        'Display name required',
        'Please enter your display name.'
      );
      return;
    }

    if (!/^[a-zA-Z0-9._]{3,30}$/.test(cleanUsername)) {
      Alert.alert(
        'Invalid username',
        'Use 3–30 characters. Letters, numbers, dots and underscores are allowed.'
      );
      return;
    }

    setSaving(true);

    try {
      const updatedProfile: ProfileData = {
        displayName: cleanName,
        username: cleanUsername,
        bio: bio.trim(),
        website: website.trim(),
        profileImage,
      };

      await AsyncStorage.setItem(
        PROFILE_KEY,
        JSON.stringify(updatedProfile)
      );

      Alert.alert(
        'Profile updated',
        'Your VYNIX profile has been saved successfully.',
        [
          {
            text: 'Done',
            onPress: () => router.back(),
          },
        ]
      );
    } catch {
      Alert.alert(
        'Save failed',
        'We could not save your profile. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#EC4899" />
        <Text style={styles.loadingText}>Loading profile...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* HEADER */}

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => router.back()}
        >
          <Ionicons
            name="arrow-back"
            size={23}
            color="#161616"
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Edit profile</Text>

        <TouchableOpacity
          onPress={handleSave}
          disabled={saving}
        >
          <Text style={styles.headerSave}>
            {saving ? 'Saving...' : 'Save'}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >

        {/* PROFILE PHOTO */}

        <View style={styles.photoSection}>
          <View style={styles.storyRing}>
            <View style={styles.avatar}>
              {profileImage ? (
                <Image
                  source={{ uri: profileImage }}
                  style={styles.avatarImage}
                />
              ) : (
                <Ionicons
                  name="person-outline"
                  size={43}
                  color="#A1A1AA"
                />
              )}
            </View>
          </View>

          <TouchableOpacity
            onPress={changePhoto}
            style={styles.changePhotoButton}
          >
            <Ionicons
              name="camera-outline"
              size={16}
              color="#EC4899"
            />

            <Text style={styles.changePhoto}>
              Change photo
            </Text>
          </TouchableOpacity>
        </View>

        {/* PROFILE INFORMATION */}

        <View style={styles.form}>

          <Text style={styles.sectionTitle}>
            Personal information
          </Text>

          {/* DISPLAY NAME */}

          <Text style={styles.label}>Display name</Text>

          <TextInput
            style={styles.input}
            placeholder="Your display name"
            placeholderTextColor="#A1A1AA"
            value={displayName}
            onChangeText={setDisplayName}
            maxLength={30}
          />

          <Text style={styles.fieldHint}>
            Your name appears on your VYNIX profile.
          </Text>

          {/* USERNAME */}

          <Text style={styles.label}>Username</Text>

          <View style={styles.usernameInput}>
            <Text style={styles.atSymbol}>@</Text>

            <TextInput
              style={styles.usernameField}
              placeholder="yourusername"
              placeholderTextColor="#A1A1AA"
              value={username}
              onChangeText={text =>
                setUsername(text.replace(/\s/g, ''))
              }
              autoCapitalize="none"
              autoCorrect={false}
              maxLength={30}
            />
          </View>

          <Text style={styles.fieldHint}>
            Your unique VYNIX identity.
          </Text>

          {/* BIO */}

          <Text style={styles.label}>Bio</Text>

          <TextInput
            style={[styles.input, styles.bioInput]}
            placeholder="Tell the world about yourself..."
            placeholderTextColor="#A1A1AA"
            value={bio}
            onChangeText={setBio}
            multiline
            maxLength={160}
            textAlignVertical="top"
          />

          <Text style={styles.characterCount}>
            {bio.length}/160
          </Text>

          {/* WEBSITE */}

          <Text style={styles.label}>Website</Text>

          <View style={styles.websiteInput}>
            <Ionicons
              name="link-outline"
              size={19}
              color="#888888"
            />

            <TextInput
              style={styles.websiteField}
              placeholder="https://yourwebsite.com"
              placeholderTextColor="#A1A1AA"
              value={website}
              onChangeText={setWebsite}
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="url"
            />
          </View>

        </View>

        {/* SAVE BUTTON */}

        <TouchableOpacity
          style={[
            styles.saveButton,
            saving && styles.disabledButton,
          ]}
          onPress={handleSave}
          disabled={saving}
          activeOpacity={0.85}
        >
          {saving ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.saveButtonText}>
              Save changes
            </Text>
          )}
        </TouchableOpacity>

        <View style={{ height: 35 }} />

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  loadingContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  loadingText: {
    color: '#888888',
    fontSize: 13,
    marginTop: 12,
  },

  header: {
    height: 60,
    paddingHorizontal: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },

  headerButton: {
    width: 35,
    height: 40,
    justifyContent: 'center',
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#161616',
  },

  headerSave: {
    fontSize: 14,
    color: '#EC4899',
    fontWeight: '800',
  },

  scrollContent: {
    paddingBottom: 20,
  },

  photoSection: {
    alignItems: 'center',
    paddingVertical: 28,
  },

  storyRing: {
    width: 112,
    height: 112,
    borderRadius: 56,
    borderWidth: 3,
    borderColor: '#EC4899',
    backgroundColor: '#7C3AED',
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatar: {
    width: 102,
    height: 102,
    borderRadius: 51,
    backgroundColor: '#F4F4F5',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },

  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 51,
  },

  changePhotoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 13,
  },

  changePhoto: {
    color: '#EC4899',
    fontSize: 13,
    fontWeight: '700',
  },

  form: {
    paddingHorizontal: 21,
  },

  sectionTitle: {
    color: '#161616',
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 5,
  },

  label: {
    fontSize: 13,
    fontWeight: '700',
    color: '#222222',
    marginBottom: 9,
    marginTop: 21,
  },

  input: {
    borderWidth: 1,
    borderColor: '#E7E7E7',
    backgroundColor: '#FAFAFA',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 14,
    fontSize: 14,
    color: '#222222',
  },

  fieldHint: {
    color: '#999999',
    fontSize: 11,
    marginTop: 7,
  },

  usernameInput: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E7E7E7',
    backgroundColor: '#FAFAFA',
    borderRadius: 10,
    paddingHorizontal: 14,
  },

  atSymbol: {
    fontSize: 15,
    color: '#EC4899',
    fontWeight: '800',
  },

  usernameField: {
    flex: 1,
    paddingVertical: 14,
    paddingLeft: 8,
    fontSize: 14,
    color: '#222222',
  },

  bioInput: {
    height: 110,
    paddingTop: 13,
  },

  characterCount: {
    color: '#999999',
    fontSize: 11,
    textAlign: 'right',
    marginTop: 7,
  },

  websiteInput: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E7E7E7',
    backgroundColor: '#FAFAFA',
    borderRadius: 10,
    paddingHorizontal: 13,
  },

  websiteField: {
    flex: 1,
    paddingVertical: 14,
    paddingLeft: 9,
    fontSize: 14,
    color: '#222222',
  },

  saveButton: {
    backgroundColor: '#EC4899',
    marginHorizontal: 21,
    marginTop: 30,
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
  },

  disabledButton: {
    opacity: 0.65,
  },

  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
});