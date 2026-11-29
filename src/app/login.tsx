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
} from 'react-native';

export default function LoginScreen() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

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

        {/* VYNIX BRAND */}
        <View style={styles.brandContainer}>
          <Text style={styles.logo}>
            VYNIX
          </Text>

          <Text style={styles.tagline}>
            REDEFINING THE DIGITAL WORLD
          </Text>
        </View>

        {/* WELCOME */}
        <View style={styles.headingContainer}>
          <Text style={styles.heading}>
            Welcome back.
          </Text>

          <Text style={styles.description}>
            Sign in to continue to your world.
          </Text>
        </View>

        {/* EMAIL */}
        <View style={styles.fieldContainer}>
          <Text style={styles.label}>
            Email address
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            placeholderTextColor="#A0A0A0"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            value={email}
            onChangeText={setEmail}
          />
        </View>

        {/* PASSWORD */}
        <View style={styles.fieldContainer}>
          <Text style={styles.label}>
            Password
          </Text>

          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Enter your password"
              placeholderTextColor="#A0A0A0"
              secureTextEntry={!showPassword}
              autoCapitalize="none"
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
        </View>

        {/* FORGOT PASSWORD */}
        <TouchableOpacity
          style={styles.forgotContainer}
          activeOpacity={0.7}
        >
          <Text style={styles.forgotText}>
            Forgot password?
          </Text>
        </TouchableOpacity>

        {/* LOGIN BUTTON */}
       <TouchableOpacity
  style={styles.loginButton}
  activeOpacity={0.85}
 onPress={() => router.replace('/interests')}
>
          <Text style={styles.loginButtonText}>
            Log in
          </Text>
        </TouchableOpacity>

        {/* REGISTER LINK */}
        <View style={styles.registerContainer}>
          <Text style={styles.registerLabel}>
            Don&apos;t have an account?
          </Text>

          <TouchableOpacity
            onPress={() => router.push('/register')}
            activeOpacity={0.7}
          >
            <Text style={styles.registerLink}>
              Sign up
            </Text>
          </TouchableOpacity>
        </View>

        {/* BRAND FOOTER */}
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
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 28,
    paddingTop: 85,
    paddingBottom: 35,
  },

  brandContainer: {
    alignItems: 'center',
    marginBottom: 85,
  },

  logo: {
    color: '#111111',
    fontSize: 37,
    fontWeight: '900',
    letterSpacing: 7,
  },

  tagline: {
    color: '#888888',
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 2.5,
    marginTop: 10,
  },

  headingContainer: {
    marginBottom: 38,
  },

  heading: {
    color: '#111111',
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: -1.3,
  },

  description: {
    color: '#777777',
    fontSize: 14,
    marginTop: 11,
    lineHeight: 21,
  },

  fieldContainer: {
    marginBottom: 25,
  },

  label: {
    color: '#222222',
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 11,
  },

  input: {
    height: 58,
    backgroundColor: '#FAFAFA',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 12,
    paddingHorizontal: 17,
    color: '#111111',
    fontSize: 15,
  },

  passwordContainer: {
    height: 58,
    backgroundColor: '#FAFAFA',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 17,
  },

  passwordInput: {
    flex: 1,
    height: '100%',
    color: '#111111',
    fontSize: 15,
  },

  showPassword: {
    color: '#EC4899',
    fontSize: 13,
    fontWeight: '700',
    paddingLeft: 12,
  },

  forgotContainer: {
    alignSelf: 'flex-end',
    marginTop: -5,
    marginBottom: 32,
  },

  forgotText: {
    color: '#EC4899',
    fontSize: 13,
    fontWeight: '600',
  },

  loginButton: {
    height: 58,
    backgroundColor: '#EC4899',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },

  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.5,
  },

  registerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 35,
    gap: 5,
  },

  registerLabel: {
    color: '#777777',
    fontSize: 13,
  },

  registerLink: {
    color: '#EC4899',
    fontSize: 13,
    fontWeight: '800',
  },

  footer: {
    color: '#AAAAAA',
    fontSize: 9,
    fontWeight: '600',
    letterSpacing: 1.5,
    textAlign: 'center',
    marginTop: 75,
  },
});