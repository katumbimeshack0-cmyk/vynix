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

const MenuRow = ({
    icon,
    title,
    description,
    onPress,
    danger = false,
  }: {
    icon: keyof typeof Ionicons.glyphMap;
    title: string;
    description: string;
    onPress: () => void;
    danger?: boolean;
  }) => (
    <TouchableOpacity
      style={styles.row}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Ionicons
        name={icon}
        size={22}
        color={danger ? '#D93655' : '#222222'}
      />

      <View style={styles.rowContent}>
        <Text style={[styles.rowTitle, danger && styles.dangerText]}>
          {title}
        </Text>
        <Text style={styles.description}>{description}</Text>
      </View>

      <Ionicons name="chevron-forward" size={19} color="#999999" />
    </TouchableOpacity>
  );

export default function AccountManagementScreen() {
  const router = useRouter();

  const showComingSoon = (title: string) => {
    Alert.alert(
      title,
      'This account management feature will be available soon.'
    );
  };

  
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={25} color="#111111" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Account Management</Text>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.intro}>
          <View style={styles.iconCircle}>
            <Ionicons
              name="person-circle-outline"
              size={38}
              color="#EC4899"
            />
          </View>

          <Text style={styles.introTitle}>Manage your account</Text>

          <Text style={styles.introDescription}>
            Control your VYNIX account information, account status
            and important account preferences.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>ACCOUNT INFORMATION</Text>

        <MenuRow
          icon="person-outline"
          title="Personal Information"
          description="Manage your name and personal details"
          onPress={() => showComingSoon('Personal Information')}
        />

        <MenuRow
          icon="at-outline"
          title="Username"
          description="Manage your VYNIX username"
          onPress={() => showComingSoon('Username')}
        />

        <MenuRow
          icon="mail-outline"
          title="Email Address"
          description="Manage your account email"
          onPress={() => showComingSoon('Email Address')}
        />

        <MenuRow
          icon="call-outline"
          title="Phone Number"
          description="Manage your registered phone number"
          onPress={() => showComingSoon('Phone Number')}
        />

        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>ACCOUNT CONTROL</Text>

        <MenuRow
          icon="download-outline"
          title="Download Your Data"
          description="Request a copy of your account information"
          onPress={() => showComingSoon('Download Your Data')}
        />

        <MenuRow
          icon="pause-circle-outline"
          title="Deactivate Account"
          description="Temporarily deactivate your account"
          onPress={() => showComingSoon('Deactivate Account')}
        />

        <MenuRow
          icon="trash-outline"
          title="Delete Account"
          description="Permanently request account deletion"
          danger
          onPress={() =>
            Alert.alert(
              'Delete Account',
              'Account deletion requests will be available after secure account management is implemented.',
              [{ text: 'OK' }]
            )
          }
        />

        <View style={styles.notice}>
          <Ionicons
            name="information-circle-outline"
            size={20}
            color="#777777"
          />

          <Text style={styles.noticeText}>
            Account changes, data requests, deactivation and
            deletion will require secure account verification.
          </Text>
        </View>

        <Text style={styles.footer}>VYNIX Account Management</Text>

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
  header: {
    height: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111111',
  },
  headerSpacer: {
    width: 25,
  },
  intro: {
    alignItems: 'center',
    paddingHorizontal: 28,
    paddingTop: 30,
    paddingBottom: 25,
  },
  iconCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#FCE7F3',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  introTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111111',
  },
  introDescription: {
    fontSize: 13,
    color: '#777777',
    lineHeight: 20,
    textAlign: 'center',
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#888888',
    letterSpacing: 0.7,
    marginHorizontal: 20,
    marginTop: 23,
    marginBottom: 8,
  },
  row: {
    minHeight: 76,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  rowContent: {
    flex: 1,
    marginLeft: 15,
    marginRight: 10,
  },
  rowTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#171717',
  },
  description: {
    fontSize: 12,
    color: '#888888',
    marginTop: 5,
    lineHeight: 17,
  },
  dangerText: {
    color: '#D93655',
  },
  divider: {
    height: 1,
    backgroundColor: '#EEEEEE',
    marginTop: 12,
  },
  notice: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#F8F8F8',
    marginHorizontal: 20,
    marginTop: 28,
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
  footer: {
    textAlign: 'center',
    fontSize: 11,
    color: '#999999',
    marginTop: 22,
  },
});