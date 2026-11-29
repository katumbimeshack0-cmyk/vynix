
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
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const PINK = '#EC4899';
const LIGHT_PINK = '#FCE7F3';
const BLACK = '#171717';
const GREY = '#888888';
const DIVIDER = '#EEEEEE';
const WHITE = '#FFFFFF';

type SecurityRowProps = {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  onPress: () => void;
};

function SecurityRow({
  icon,
  title,
  description,
  onPress,
}: SecurityRowProps) {
  return (
    <TouchableOpacity
      style={styles.row}
      onPress={onPress}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={title}
    >
      <View style={styles.iconContainer}>
        <Ionicons
          name={icon}
          size={21}
          color={BLACK}
        />
      </View>

      <View style={styles.rowContent}>
        <Text style={styles.rowTitle}>
          {title}
        </Text>

        <Text style={styles.rowDescription}>
          {description}
        </Text>
      </View>

      <Ionicons
        name="chevron-forward"
        size={18}
        color="#AAAAAA"
      />
    </TouchableOpacity>
  );
}

function SectionTitle({ title }: { title: string }) {
  return (
    <Text style={styles.sectionTitle}>
      {title}
    </Text>
  );
}

export default function SecurityScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const showComingSoon = (title: string) => {
    Alert.alert(
      title,
      'This security feature will be available soon.',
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
          style={styles.backButton}
          activeOpacity={0.7}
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
          Security
        </Text>

        <View style={styles.headerRight} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.intro}>
          <View style={styles.securityIcon}>
            <Ionicons
              name="shield-checkmark-outline"
              size={32}
              color={PINK}
            />
          </View>

          <Text style={styles.introTitle}>
            Protect your account
          </Text>

          <Text style={styles.introDescription}>
            Manage your security preferences and keep your
            VYNIX account protected.
          </Text>
        </View>

        <SectionTitle title="ACCOUNT SECURITY" />

        <SecurityRow
          icon="key-outline"
          title="Change Password"
          description="Update your account password"
          onPress={() => showComingSoon('Change Password')}
        />

        <SecurityRow
          icon="phone-portrait-outline"
          title="Two-Factor Authentication"
          description="Add an extra layer of account protection"
          onPress={() =>
            showComingSoon('Two-Factor Authentication')
          }
        />

        <SecurityRow
          icon="mail-outline"
          title="Email Verification"
          description="Manage your verified email address"
          onPress={() => showComingSoon('Email Verification')}
        />

        <SecurityRow
          icon="call-outline"
          title="Phone Verification"
          description="Manage your verified phone number"
          onPress={() => showComingSoon('Phone Verification')}
        />

        <View style={styles.divider} />

        <SectionTitle title="LOGIN & DEVICES" />

        <SecurityRow
          icon="phone-portrait-outline"
          title="Your Devices"
          description="Review devices connected to your account"
          onPress={() => showComingSoon('Your Devices')}
        />

        <SecurityRow
          icon="time-outline"
          title="Login Activity"
          description="Review recent account login activity"
          onPress={() => showComingSoon('Login Activity')}
        />

        <SecurityRow
          icon="log-out-outline"
          title="Manage Sessions"
          description="Manage active account sessions"
          onPress={() => showComingSoon('Manage Sessions')}
        />

        <View style={styles.divider} />

        <SectionTitle title="ACCOUNT PROTECTION" />

        <SecurityRow
          icon="alert-circle-outline"
          title="Security Alerts"
          description="Learn about important account security events"
          onPress={() => showComingSoon('Security Alerts')}
        />

        <SecurityRow
          icon="help-circle-outline"
          title="Report a Security Problem"
          description="Get help with suspicious account activity"
          onPress={() => showComingSoon('Security Support')}
        />

        <View style={styles.notice}>
          <Ionicons
            name="information-circle-outline"
            size={20}
            color={GREY}
          />

          <Text style={styles.noticeText}>
            Security controls and account activity features
            will become available as VYNIX authentication
            services are integrated.
          </Text>
        </View>

        <Text style={styles.version}>
          VYNIX SECURITY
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
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: DIVIDER,
  },

  backButton: {
    width: 36,
    height: 42,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: BLACK,
  },

  headerRight: {
    width: 36,
  },

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    paddingBottom: 12,
  },

  intro: {
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingTop: 32,
    paddingBottom: 25,
  },

  securityIcon: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: LIGHT_PINK,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 17,
  },

  introTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: BLACK,
    textAlign: 'center',
  },

  introDescription: {
    fontSize: 13,
    color: GREY,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 8,
    maxWidth: 300,
  },

  sectionTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: GREY,
    letterSpacing: 0.9,
    marginHorizontal: 20,
    marginTop: 22,
    marginBottom: 8,
  },

  row: {
    minHeight: 74,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },

  iconContainer: {
    width: 36,
    height: 36,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },

  rowContent: {
    flex: 1,
    marginLeft: 10,
    marginRight: 10,
  },

  rowTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: BLACK,
  },

  rowDescription: {
    fontSize: 11,
    color: GREY,
    marginTop: 5,
    lineHeight: 16,
  },

  divider: {
    height: 1,
    backgroundColor: DIVIDER,
    marginTop: 10,
    marginHorizontal: 20,
  },

  notice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#F8F8F8',
    marginHorizontal: 20,
    marginTop: 26,
    padding: 15,
    borderRadius: 10,
  },

  noticeText: {
    flex: 1,
    fontSize: 12,
    color: '#777777',
    lineHeight: 19,
    marginLeft: 10,
  },

  version: {
    textAlign: 'center',
    color: BLACK,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    marginTop: 24,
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
