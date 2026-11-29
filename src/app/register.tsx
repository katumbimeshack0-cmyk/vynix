import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Alert,
} from 'react-native';

type ContactMethod = 'email' | 'phone';

export default function RegisterScreen() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [contact, setContact] = useState('');
  const [contactMethod, setContactMethod] =
    useState<ContactMethod>('email');

  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
  const validPhone = /^\+?[0-9\s-]{8,15}$/.test(contact);

  const validPassword =
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[0-9]/.test(password);

  const handleCreateAccount = () => {
    if (!name.trim()) {
      Alert.alert('Full name required', 'Please enter your full name.');
      return;
    }

    if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) {
      Alert.alert(
        'Invalid username',
        'Use 3â€“20 characters. Letters, numbers and underscores only.'
      );
      return;
    }

    if (!contact.trim()) {
      Alert.alert(
        'Contact required',
        `Please enter your ${contactMethod === 'email' ? 'email address' : 'phone number'}.`
      );
      return;
    }

    if (contactMethod === 'email' && !validEmail) {
      Alert.alert('Invalid email', 'Please enter a valid email address.');
      return;
    }

    if (contactMethod === 'phone' && !validPhone) {
      Alert.alert('Invalid phone number', 'Please enter a valid phone number.');
      return;
    }

    if (!validPassword) {
      Alert.alert(
        'Password too weak',
        'Use at least 8 characters, including uppercase, lowercase and a number.'
      );
      return;
    }

    if (!acceptedTerms) {
      Alert.alert(
        'Acceptance required',
        'Please accept the Terms of Service and Privacy Policy to continue.'
      );
      return;
    }

    Alert.alert(
      'Registration complete',
      'Your details have passed VYNIX registration checks. Continue to Log in.',
      [{ text: 'Continue to Log in', onPress: () => router.replace('/login') }]
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.brandContainer}>
          <Text style={styles.logo}>VYNIX</Text>
          <Text style={styles.tagline}>
            REDEFINING THE DIGITAL WORLD
          </Text>
        </View>

        <View style={styles.headingContainer}>
          <Text style={styles.heading}>Create your account.</Text>
          <Text style={styles.description}>
            Your world starts here. Create your VYNIX identity.
          </Text>
        </View>

        <View style={styles.fieldContainer}>
          <Text style={styles.label}>Full name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your full name"
            placeholderTextColor="#A0A0A0"
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
            autoCorrect={false}
          />
        </View>

        <View style={styles.fieldContainer}>
          <Text style={styles.label}>Username</Text>
          <TextInput
            style={styles.input}
            placeholder="Create your username"
            placeholderTextColor="#A0A0A0"
            value={username}
            onChangeText={(value) =>
              setUsername(value.replace(/\s/g, '').toLowerCase())
            }
            autoCapitalize="none"
            autoCorrect={false}
            maxLength={20}
          />
          <Text style={styles.helperText}>
            3â€“20 characters. Letters, numbers and underscores.
          </Text>
        </View>

        <View style={styles.fieldContainer}>
          <Text style={styles.label}>Registration method</Text>

          <View style={styles.methodContainer}>
            <TouchableOpacity
              style={[
                styles.methodButton,
                contactMethod === 'email' && styles.activeMethod,
              ]}
              onPress={() => {
                setContactMethod('email');
                setContact('');
              }}
            >
              <Text
                style={[
                  styles.methodText,
                  contactMethod === 'email' && styles.activeMethodText,
                ]}
              >
                Email
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.methodButton,
                contactMethod === 'phone' && styles.activeMethod,
              ]}
              onPress={() => {
                setContactMethod('phone');
                setContact('');
              }}
            >
              <Text
                style={[
                  styles.methodText,
                  contactMethod === 'phone' && styles.activeMethodText,
                ]}
              >
                Phone number
              </Text>
            </TouchableOpacity>
          </View>

          <TextInput
            style={styles.input}
            placeholder={
              contactMethod === 'email'
                ? 'Enter your email address'
                : 'Enter your phone number'
            }
            placeholderTextColor="#A0A0A0"
            value={contact}
            onChangeText={setContact}
            keyboardType={
              contactMethod === 'email' ? 'email-address' : 'phone-pad'
            }
            autoCapitalize="none"
            autoCorrect={false}
          />

          {contactMethod === 'phone' && (
            <Text style={styles.helperText}>
              Include your country code, for example +254.
            </Text>
          )}
        </View>

        <View style={styles.fieldContainer}>
          <Text style={styles.label}>Password</Text>

          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Create a strong password"
              placeholderTextColor="#A0A0A0"
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoCorrect={false}
              value={password}
              onChangeText={setPassword}
            />

            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              activeOpacity={0.7}
            >
              <Text style={styles.showPassword}>
                {showPassword ? 'Hide' : 'Show'}
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.helperText}>
            At least 8 characters, uppercase, lowercase and a number.
          </Text>
        </View>

        <View style={styles.termsContainer}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setAcceptedTerms(!acceptedTerms)}
          >
            <View style={[styles.checkbox, acceptedTerms && styles.checkedBox]}>
              {acceptedTerms && (
                <Text style={styles.checkmark}>âœ“</Text>
              )}
            </View>
          </TouchableOpacity>

          <Text style={styles.termsText}>
            I agree to the{' '}
            <Text
              style={styles.termsLink}
              onPress={() => router.push('/terms')}
            >
              Terms of Service
            </Text>
            {' '}and{' '}
            <Text
              style={styles.termsLink}
              onPress={() => router.push('/privacy')}
            >
              Privacy Policy
            </Text>.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.85}
          onPress={handleCreateAccount}
        >
          <Text style={styles.buttonText}>Create account</Text>
        </TouchableOpacity>

        <View style={styles.loginContainer}>
          <Text style={styles.loginLabel}>
            Already have an account?
          </Text>

          <TouchableOpacity
            onPress={() => router.push('/login')}
            activeOpacity={0.7}
          >
            <Text style={styles.loginLink}>Log in</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>
          YOUR WORLD. YOUR EXPRESSION. YOUR VYNIX.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  container: {
    flexGrow: 1,
    paddingHorizontal: 26,
    paddingTop: 55,
    paddingBottom: 35,
  },

  brandContainer: {
    alignItems: 'center',
    marginBottom: 42,
  },

  logo: {
    color: '#111111',
    fontSize: 36,
    fontWeight: '900',
    letterSpacing: 7,
  },

  tagline: {
    color: '#888888',
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 2.5,
    marginTop: 9,
  },

  headingContainer: {
    marginBottom: 30,
  },

  heading: {
    color: '#111111',
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -1,
  },

  description: {
    color: '#777777',
    fontSize: 14,
    marginTop: 10,
    lineHeight: 21,
  },

  fieldContainer: {
    marginBottom: 20,
  },

  label: {
    color: '#222222',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 10,
  },

  input: {
    height: 56,
    backgroundColor: '#FAFAFA',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 12,
    paddingHorizontal: 16,
    color: '#111111',
    fontSize: 14,
  },

  helperText: {
    color: '#999999',
    fontSize: 11,
    marginTop: 8,
    lineHeight: 16,
  },

  methodContainer: {
    flexDirection: 'row',
    backgroundColor: '#F5F5F5',
    padding: 4,
    borderRadius: 12,
    marginBottom: 12,
  },

  methodButton: {
    flex: 1,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 9,
  },

  activeMethod: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EC4899',
  },

  methodText: {
    color: '#777777',
    fontSize: 13,
    fontWeight: '600',
  },

  activeMethodText: {
    color: '#EC4899',
    fontWeight: '800',
  },

  passwordContainer: {
    height: 56,
    backgroundColor: '#FAFAFA',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },

  passwordInput: {
    flex: 1,
    height: '100%',
    color: '#111111',
    fontSize: 14,
  },

  showPassword: {
    color: '#EC4899',
    fontSize: 13,
    fontWeight: '700',
    paddingLeft: 12,
  },

  termsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
    marginBottom: 22,
  },

  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1.5,
    borderColor: '#CCCCCC',
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  checkedBox: {
    backgroundColor: '#EC4899',
    borderColor: '#EC4899',
  },

  checkmark: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },

  termsText: {
    flex: 1,
    color: '#777777',
    fontSize: 12,
    lineHeight: 19,
  },

  termsLink: {
    color: '#EC4899',
    fontWeight: '700',
  },

  button: {
    height: 56,
    backgroundColor: '#EC4899',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.4,
  },

  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 27,
    gap: 5,
  },

  loginLabel: {
    color: '#777777',
    fontSize: 13,
  },

  loginLink: {
    color: '#EC4899',
    fontSize: 13,
    fontWeight: '800',
  },

  footer: {
    color: '#AAAAAA',
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 1.3,
    textAlign: 'center',
    marginTop: 45,
  },
});
