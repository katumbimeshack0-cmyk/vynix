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
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type MenuItem = {
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  route?: string;
};

type MenuSection = {
  title: string;
  items: MenuItem[];
};

export default function MenuScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const sections: MenuSection[] = [
        {
      title: 'SHOP',
      items: [
        {
          title: 'Discover Products',
          description: 'Explore products from VYNIX sellers',
          icon: 'storefront-outline',
          route: '/shop',
        },
        {
          title: 'Categories',
          description: 'Explore products by category',
          icon: 'grid-outline',
          route: '/shop',
        },
        {
          title: 'My Orders',
          description: 'Track your shopping orders',
          icon: 'cube-outline',
          route: '/my-orders',
        },
        {
          title: 'Shopping Cart',
          description: 'View products you want to buy',
          icon: 'cart-outline',
          route: '/cart',
        },
      ],
    },
       {
      title: 'FINANCIAL',
      items: [
        {
          title: 'Wallet',
          description: 'Manage your balance and payments',
          icon: 'wallet-outline',
          route: '/wallet',
        },
        {
          title: 'Transaction History',
          description: 'View your payment activity',
          icon: 'receipt-outline',
          route: '/transactions',
        },
        {
          title: 'Get Coins',
          description: 'Purchase coins and manage your balance',
          icon: 'add-circle-outline',
          route: '/coins',
        },
      ],
    },
    {
      title: 'VYNIX STUDIO',
      items: [
               {
          title: 'Analytics',
          description: 'Track your performance and audience insights',
          icon: 'analytics-outline',
          route: '/analytics',
        },
        {
  title: 'Go Live',
  description: 'Broadcast live and connect with your audience',
  icon: 'radio-outline',
  route: '/go-live',
},
       {
  title: 'Recommended Tools',
  description: 'Discover tools to grow your presence',
  icon: 'construct-outline',
  route: '/recommended-tools',
},
      ],
    },
    {
      title: 'MONETIZATION',
      items: [
        {
          title: 'Creator Monetization',
          description: 'Manage your creator earning opportunities',
    icon: 'cash-outline',
          route: '/monetization',
        },
        {
          title: 'Gifts & Live Rewards',
          description: 'Manage gifts and live streaming rewards',
          icon: 'gift-outline',
          route: '/live-rewards',
        },
        {
          title: 'Fan Tips',
          description: 'Receive support from your audience',
          icon: 'heart-outline',
          route: '/fan-tips',
        },
        {
          title: 'Earnings Overview',
          description: 'Track your creator earnings',
          icon: 'wallet-outline',
          route: '/earnings',
        },
        {
          title: 'Withdrawal Management',
          description: 'Manage payouts and withdrawal methods',
          icon: 'card-outline',
          route: '/withdrawals',
        },
      ],
    },
    {
      title: 'BUSINESS',items: [
       {
  title: 'Business Home',
  description: 'Manage and grow your business',
  icon: 'business-outline',
  route: '/business',
},
       {
  title: 'Verify Account',
  description: 'Build trust with business verification',
  icon: 'shield-checkmark-outline',
  route: '/verify-account',
},
       {
  title: 'Recommended Actions',
  description: 'Discover your next growth opportunities',
  icon: 'sparkles-outline',
  route: '/recommended-actions',
},
      ],
    },

    {
title: 'BOOST CONTENT',
      items: [
        {
          title: 'Create',
          description: 'Create a promotion for your content',
          icon: 'add-circle-outline',
          route: '/create',
        },
       {
  title: 'Dashboard',
  description: 'Monitor your promotion performance',
  icon: 'stats-chart-outline',
  route: '/boost-dashboard',
},
       {
  title: 'Terms',
  description: 'Review promotion policies and conditions',
  icon: 'document-text-outline',
  route: '/boost-terms',
},
        {
  title: 'Get Coins',
  description: 'Access coins for promotional activities',
  icon: 'wallet-outline',
  route: '/coins',
},
      ],
    },

    {
      title: 'ACCOUNT',
      items: [
        {
          title: 'Edit Profile',
          description: 'Update your personal information',
          icon: 'person-outline',
          route: '/profile',
        },
       {
  title: 'Settings and Privacy',
  description: 'Control your account preferences',
  icon: 'settings-outline',
  route: '/settings',
},
      {
  title: 'Security',
  description: 'Manage account security',
  icon: 'shield-checkmark-outline',
  route: '/security',
},
       {
  title: 'Account Management',
  description: 'Manage your VYNIX account',
  icon: 'person-circle-outline',
  route: '/account-management',
},
      ],
    },

   {
  title: 'SUPPORT',
  items: [
        {
      title: 'AI Help',
      description: 'Get intelligent support anytime, 24/7',
      icon: 'sparkles-outline',
      route: '/ai-help',
    },
    {
      title: 'Help Centre',
      description: 'Find answers and get assistance',
      icon: 'help-circle-outline',
      route: '/help-centre',
    },
    {
      title: 'Report a Problem',
      description: 'Tell us about an issue',
      icon: 'alert-circle-outline',
      route: '/report-problem',
    },
    {
      title: 'About VYNIX',
      description: 'Learn more about VYNIX',
      icon: 'information-circle-outline',
      route: '/about-vynix',
    },
    ],
  },
];
  const handleMenuPress = (item: MenuItem) => {
    if (item.route) {
      router.push(item.route as any);
      return;
    }

    const messages: Record<string, string> = {
      'Transaction History':
        'Your transaction history will appear here.',

      'Get Coins':
        'VYNIX Coins will be available soon.',

      Analytics:
        'Your creator analytics will appear here.',

      'Go Live':
        'VYNIX Live is coming soon.',

      'Recommended Tools':
        'Recommended creator tools will appear here.',

      'Business Home':
        'Your Business Home will be available soon.',

      'Verify Account':
        'Business verification is coming soon.',

      'Recommended Actions':
        'Your recommended business actions will appear here.',

      Dashboard:
        'Your promotion dashboard will appear here.',

      Terms:
        'VYNIX promotion terms will be available here.',

      'Settings and Privacy':
        'Account settings will be available soon.',

      Security:
        'Security controls are coming soon.',

      'Account Management':
        'Account management is coming soon.',

      'Help Centre':
        'VYNIX support will be available soon.',

      'Report a Problem':
        'Problem reporting will be available soon.',

      'About VYNIX':
        'VYNIX — Redefining the Digital World.',
    };

    Alert.alert(
      item.title,
      messages[item.title] || 'This feature is coming soon.'
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View
  style={[
    styles.header,
    {
      height: 58 + insets.top,
      paddingTop: insets.top,
    },
  ]}
>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Ionicons
            name="arrow-back"
            size={24}
            color="#111111"
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Menu</Text>

        <View style={styles.headerRight} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
  styles.scrollContent,
  {
    paddingBottom: 35 + insets.bottom,
  },
]}
      >
        <View style={styles.brandSection}>
          <Text style={styles.brandName}>VYNIX</Text>

          <Text style={styles.brandTagline}>
            Redefining the Digital World.
          </Text>
        </View>

        {sections.map((section) => (
          <View
            key={section.title}
            style={styles.section}
          >
            <Text style={styles.sectionTitle}>
              {section.title}
            </Text>

            <View style={styles.sectionCard}>
              {section.items.map((item, index) => (
                <TouchableOpacity
                  key={`${section.title}-${item.title}`}
                  style={[
                    styles.menuItem,
                    index !== section.items.length - 1 &&
                      styles.menuItemBorder,
                  ]}
                  activeOpacity={0.7}
                  onPress={() => handleMenuPress(item)}
                >
                  <View style={styles.iconContainer}>
                    <Ionicons
                      name={item.icon}
                      size={22}
                      color="#EC4899"
                    />
                  </View>

                  <View style={styles.itemTextContainer}>
                    <Text style={styles.itemTitle}>
                      {item.title}
                    </Text>

                    <Text style={styles.itemDescription}>
                      {item.description}
                    </Text>
                  </View>

                  <Ionicons
                    name="chevron-forward"
                    size={19}
                    color="#A1A1AA"
                  />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        <View style={styles.footer}>
          <Text style={styles.footerBrand}>
            VYNIX
          </Text>

          <Text style={styles.footerText}>
            Redefining the Digital World.
          </Text>

          <Text style={styles.version}>
            Version 1.0.0
          </Text>
        </View>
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
    borderBottomColor: '#F0F0F0',
  },

  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },

  headerTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#111111',
  },

  headerRight: {
    width: 40,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 35,
  },

  brandSection: {
    paddingTop: 25,
    paddingBottom: 27,
  },

  brandName: {
    fontSize: 29,
    fontWeight: '900',
    letterSpacing: 2,
    color: '#111111',
  },

  brandTagline: {
    marginTop: 5,
    fontSize: 13,
    color: '#888888',
  },

  section: {
    marginBottom: 27,
  },

  sectionTitle: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.3,
    color: '#929292',
    marginBottom: 11,
  },

  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 14,
    paddingHorizontal: 13,
  },

  menuItem: {
    minHeight: 75,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },

  menuItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#F1F1F1',
  },

  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#FFF0F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 13,
  },

  itemTextContainer: {
    flex: 1,
    justifyContent: 'center',
  },

  itemTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#171717',
  },

  itemDescription: {
    fontSize: 11,
    color: '#888888',
    marginTop: 5,
  },

  footer: {
    alignItems: 'center',
    paddingTop: 12,
    paddingBottom: 15,
  },

  footerBrand: {
    fontSize: 17,
    fontWeight: '900',
    letterSpacing: 2,
    color: '#7C3AED',
  },

  footerText: {
    fontSize: 11,
    color: '#999999',
    marginTop: 5,
  },

  version: {
    fontSize: 10,
    color: '#BBBBBB',
    marginTop: 9,
  },
});