import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  StatusBar,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const PINK = '#EC4899';
const PURPLE = '#7C3AED';

export default function AccountInformationScreen() {
  const router = useRouter();

  const [displayName, setDisplayName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');

  const [editing, setEditing] = useState(false);

  const handleSave = () => {
    if (!username.trim() || !displayName.trim()) {
      Alert.alert(
        'Missing information',
        'Please enter your display name and username.',
      );
      return;
    }

    setEditing(false);

    Alert.alert(
      'Changes saved locally',
      'Your changes are currently saved in this screen only. Account syncing will require backend integration.',
    );
  };

  const renderField = (
    label: string,
    value: string,
    onChangeText: (text: string) => void,
    placeholder: string,
    icon: keyof typeof Ionicons.glyphMap,
    keyboardType: 'default' | 'email-address' | 'phone-pad' = 'default',
  ) => (
    <View style={styles.fieldContainer}>
      <View style={styles.fieldIcon}>
        <Ionicons name={icon} size={20} color="#555555" />
      </View>

      <View style={styles.fieldContent}>
        <Text style={styles.fieldLabel}>{label}</Text>

        <TextInput
          style={[
            styles.input,
            !editing && styles.disabledInput,
          ]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#A0A0A0"
          editable={editing}
          keyboardType={keyboardType}
          autoCapitalize={
            keyboardType === 'email-address' ? 'none' : 'sentences'
          }
        />
      </View>

      {editing && (
        <Ionicons
          name="create-outline"
          size={19}
          color={PINK}
        />
      )}
    </View>
  );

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

        <Text style={styles.headerTitle}>Account Information</Text>

        <TouchableOpacity
          onPress={() => setEditing(!editing)}
        >
          <Text style={styles.editButton}>
            {editing ? 'Cancel' : 'Edit'}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.intro}>
          <View style={styles.avatar}>
            <Ionicons
              name="person-outline"
              size={34}
              color={PURPLE}
            />
          </View>

          <Text style={styles.title}>Your account details</Text>

          <Text style={styles.subtitle}>
            Manage the personal information associated with your VYNIX account.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>PERSONAL INFORMATION</Text>

          {renderField(
            'Display name',
            displayName,
            setDisplayName,
            'Enter your display name',
            'person-outline',
          )}

          {renderField(
            'Username',
            username,
            setUsername,
            'Enter your username',
            'at-outline',
          )}

          {renderField(
            'Email address',
            email,
            setEmail,
            'Enter your email address',
            'mail-outline',
            'email-address',
          )}

          {renderField(
            'Phone number',
            phone,
            setPhone,
            'Enter your phone number',
            'call-outline',
            'phone-pad',
          )}

          {renderField(
            'Date of birth',
            dateOfBirth,
            setDateOfBirth,
            'DD/MM/YYYY',
            'calendar-outline',
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>ACCOUNT DETAILS</Text>

          <View style={styles.accountIdCard}>
            <View style={styles.accountIdIcon}>
              <Ionicons
                name="shield-checkmark-outline"
                size={22}
                color={PURPLE}
              />
            </View>

            <View style={styles.accountIdContent}>
              <Text style={styles.fieldLabel}>VYNIX Account ID</Text>
              <Text style={styles.accountIdValue}>
                Assigned to your account
              </Text>
              <Text style={styles.accountIdHint}>
                Your unique ID will appear here once assigned.
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.infoCard}>
          <Ionicons
            name="information-circle-outline"
            size={21}
            color={PURPLE}
          />

          <Text style={styles.infoText}>
            Keep your account information accurate. Some changes may require
            additional verification when account services are connected.
          </Text>
        </View>

        {editing && (
          <TouchableOpacity
            style={styles.saveButton}
            onPress={handleSave}
            activeOpacity={0.85}
          >
            <Text style={styles.saveButtonText}>Save Changes</Text>
          </TouchableOpacity>
        )}

        <Text style={styles.footer}>
          VYNIX · Redefining the Digital World.
        </Text>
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
    width: 36,
    height: 36,
    justifyContent: 'center',
  },

  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111111',
  },

  editButton: {
    fontSize: 15,
    fontWeight: '600',
    color: PINK,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 35,
  },

  intro: {
    alignItems: 'center',
    paddingTop: 28,
    paddingBottom: 30,
  },

  avatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#F5F0FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#E9DFFF',
  },

  title: {
    fontSize: 21,
    fontWeight: '800',
    color: '#111111',
  },

  subtitle: {
    fontSize: 13,
    lineHeight: 20,
    color: '#777777',
    textAlign: 'center',
    marginTop: 8,
    paddingHorizontal: 15,
  },

  section: {
    marginBottom: 26,
  },

  sectionTitle: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    color: '#888888',
    marginBottom: 8,
  },

  fieldContainer: {
    minHeight: 72,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    paddingVertical: 10,
  },

  fieldIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F7F7F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },

  fieldContent: {
    flex: 1,
  },

  fieldLabel: {
    fontSize: 12,
    color: '#777777',
    marginBottom: 5,
  },

  input: {
    fontSize: 15,
    color: '#111111',
    padding: 0,
    minHeight: 23,
  },

  disabledInput: {
    color: '#333333',
  },

  accountIdCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 17,
    paddingHorizontal: 14,
    backgroundColor: '#FAFAFA',
    borderRadius: 13,
    marginTop: 5,
  },

  accountIdIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#F0E9FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },

  accountIdContent: {
    flex: 1,
  },

  accountIdValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    marginTop: 3,
  },

  accountIdHint: {
    fontSize: 11,
    color: '#999999',
    marginTop: 4,
  },

  infoCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#F8F5FF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 20,
  },

  infoText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 19,
    color: '#666666',
    marginLeft: 10,
  },

  saveButton: {
    height: 52,
    borderRadius: 12,
    backgroundColor: PINK,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },

  saveButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  footer: {
    textAlign: 'center',
    fontSize: 11,
    color: '#AAAAAA',
    marginTop: 15,
  },
});