

import { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Switch,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const PINK = '#EC4899';
const BLACK = '#171717';
const GREY = '#888888';
const DIVIDER = '#EEEEEE';
const WHITE = '#FFFFFF';

type SettingRowProps = {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description?: string;
  onPress: () => void;
  iconColor?: string;
};

type ToggleRowProps = {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
};

function SectionTitle({ title }: { title: string }) {
  return (
    <Text style={styles.sectionTitle}>
      {title}
    </Text>
  );
}

function SettingRow({
  icon,
  title,
  description,
  onPress,
  iconColor = BLACK,
}: SettingRowProps) {
  return (
    <TouchableOpacity
      style={styles.settingRow}
      onPress={onPress}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={title}
    >
      <View style={styles.iconContainer}>
        <Ionicons name={icon} size={21} color={iconColor} />
      </View>

      <View style={styles.rowContent}>
        <Text style={styles.rowTitle}>{title}</Text>

        {description ? (
          <Text style={styles.description}>
            {description}
          </Text>
        ) : null}
      </View>

      <Ionicons
        name="chevron-forward"
        size={18}
        color="#AAAAAA"
      />
    </TouchableOpacity>
  );
}

function ToggleRow({
  icon,
  title,
  description,
  value,
  onValueChange,
}: ToggleRowProps) {
  return (
    <View style={styles.settingRow}>
      <View style={styles.iconContainer}>
        <Ionicons name={icon} size={21} color={BLACK} />
      </View>

      <View style={styles.rowContent}>
        <Text style={styles.rowTitle}>{title}</Text>
        <Text style={styles.description}>
          {description}
        </Text>
      </View>

      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{
          false: '#D5D5D5',
          true: PINK,
        }}
        thumbColor={WHITE}
        ios_backgroundColor="#D5D5D5"
        accessibilityLabel={title}
      />
    </View>
  );
}

export default function SettingsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [privateAccount, setPrivateAccount] = useState(false);
  const [activityStatus, setActivityStatus] = useState(true);
  const [personalizedContent, setPersonalizedContent] = useState(true);

  const showComingSoon = (title: string) => {
    Alert.alert(
      title,
      'This setting will be available soon.',
    );
  };

  const confirmLogout = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out of your VYNIX account?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: () => router.replace('/login'),
        },
      ],
    );
  };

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
          activeOpacity={0.7}
          style={styles.backButton}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <Ionicons
            name="arrow-back"
            size={24}
            color={BLACK}
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          Settings & Privacy
        </Text>

        <View style={styles.headerRight} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <SectionTitle title="ACCOUNT" />

        <SettingRow
          icon="person-outline"
          title="Account Information"
          description="Manage your personal details"
          onPress={() => router.push('/account-information')}
        />

        <SettingRow
          icon="shield-checkmark-outline"
          title="Verification"
          description="Apply for the VYNIX Verified badge - KSh 499/month"
          iconColor={PINK}
          onPress={() => router.push('/verification')}
        />

        <SettingRow
          icon="lock-closed-outline"
          title="Password & Security"
          description="Protect your VYNIX account"
          onPress={() => router.push('/security')}
        />

        <SettingRow
          icon="shield-outline"
          title="Privacy"
          description="Control who can interact with you"
          onPress={() => showComingSoon('Privacy')}
        />

        <View style={styles.divider} />

        <SectionTitle title="PRIVACY CONTROLS" />

        <ToggleRow
          icon="eye-outline"
          title="Private Account"
          description="Only approved followers can view your content"
          value={privateAccount}
          onValueChange={setPrivateAccount}
        />

        <ToggleRow
          icon="radio-outline"
          title="Activity Status"
          description="Allow others to see when you are active"
          value={activityStatus}
          onValueChange={setActivityStatus}
        />

        <View style={styles.divider} />

        <SectionTitle title="CONTENT & PREFERENCES" />

        <ToggleRow
          icon="sparkles-outline"
          title="Personalized Content"
          description="Get content recommendations based on your interests"
          value={personalizedContent}
          onValueChange={setPersonalizedContent}
        />

        <SettingRow
          icon="notifications-outline"
          title="Notifications"
          description="Manage your notification preferences"
          onPress={() => router.push('/notifications')}
        />

        <SettingRow
          icon="language-outline"
          title="Language"
          description="Choose your preferred language"
          onPress={() => router.push('/language')}
        />

        <SettingRow
          icon="moon-outline"
          title="Display"
          description="Manage appearance preferences"
          onPress={() => router.push('/display')}
        />

        <View style={styles.divider} />

        <SectionTitle title="SUPPORT & ABOUT" />

        <SettingRow
          icon="help-circle-outline"
          title="Help Centre"
          description="Get help with VYNIX"
          onPress={() => router.push('/help-centre')}
        />

        <SettingRow
          icon="document-text-outline"
          title="Terms & Policies"
          description="Review our terms and privacy policies"
          onPress={() => router.push('/terms')}
        />

        <SettingRow
          icon="alert-circle-outline"
          title="Report a Problem"
          description="Tell us about an issue with VYNIX"
          onPress={() => router.push('/report-problem')}
        />

        <SettingRow
          icon="information-circle-outline"
          title="About VYNIX"
          description="Version and app information"
          onPress={() => router.push('/about-vynix')}
        />

        <TouchableOpacity
          style={styles.logoutButton}
          activeOpacity={0.8}
          onPress={confirmLogout}
          accessibilityRole="button"
        >
          <Ionicons
            name="log-out-outline"
            size={19}
            color={PINK}
          />

          <Text style={styles.logoutText}>
            Log Out
          </Text>
        </TouchableOpacity>

        <Text style={styles.version}>
          VYNIX
        </Text>

        <Text style={styles.tagline}>
          Redefining the Digital World
        </Text>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: WHITE,
  },

  header: {
    height: 58,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: DIVIDER,
  },

  backButton: {
    width: 35,
    height: 40,
    justifyContent: 'center',
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: BLACK,
  },

  headerRight: {
    width: 35,
  },

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    paddingBottom: 12,
  },

  sectionTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: GREY,
    letterSpacing: 1,
    marginTop: 25,
    marginBottom: 9,
    marginHorizontal: 20,
  },

  settingRow: {
    minHeight: 70,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },

  iconContainer: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
  },

  rowContent: {
    flex: 1,
    marginLeft: 12,
    marginRight: 10,
  },

  rowTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: BLACK,
  },

  description: {
    fontSize: 11,
    color: GREY,
    marginTop: 4,
    lineHeight: 16,
  },

  divider: {
    height: 1,
    backgroundColor: DIVIDER,
    marginTop: 10,
    marginHorizontal: 20,
  },

  logoutButton: {
    height: 49,
    marginHorizontal: 20,
    marginTop: 30,
    borderWidth: 1,
    borderColor: PINK,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },

  logoutText: {
    color: PINK,
    fontSize: 14,
    fontWeight: '700',
  },

  version: {
    textAlign: 'center',
    color: BLACK,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1,
    marginTop: 25,
  },

  tagline: {
    textAlign: 'center',
    color: GREY,
    fontSize: 11,
    marginTop: 5,
  },

  bottomSpacer: {
    height: 20,
  },
});
