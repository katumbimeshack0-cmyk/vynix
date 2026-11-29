import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  StatusBar,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

type FAQ = {
  question: string;
  answer: string;
  category: string;
};

const categories = [
  'All',
  'Account',
  'Videos',
  'Wallet',
  'Safety',
];

const faqs: FAQ[] = [
  {
    category: 'Account',
    question: 'How do I create a VYNIX account?',
    answer:
      'Open VYNIX, select Create Account and follow the registration instructions. Complete your profile to get started.',
  },
  {
    category: 'Account',
    question: 'How can I change my profile information?',
    answer:
      'Open your Profile, select Edit Profile and update your display name, username, profile picture or bio.',
  },
  {
    category: 'Account',
    question: 'How do I recover my account?',
    answer:
      'Use the account recovery option on the login screen. Follow the available verification instructions to regain access.',
  },
  {
    category: 'Videos',
    question: 'How do I upload a video?',
    answer:
      'Tap the Create button in the bottom navigation. Select or record a video, edit it and follow the publishing instructions.',
  },
  {
    category: 'Videos',
    question: 'How do I delete a video?',
    answer:
      'Open your profile, select the video and use its available options to manage or delete your content.',
  },
  {
    category: 'Videos',
    question: 'How do I save videos?',
    answer:
      'Use the Favourite action on eligible videos to save them to your favourites.',
  },
  {
    category: 'Wallet',
    question: 'How does the VYNIX Wallet work?',
    answer:
      'Your VYNIX Wallet is designed to help you manage your balance, transactions and available payment services.',
  },
  {
    category: 'Wallet',
    question: 'How can I purchase VYNIX Coins?',
    answer:
      'Open Wallet or Get Coins from the Menu to explore available coin purchase options.',
  },
  {
    category: 'Wallet',
    question: 'How do creator withdrawals work?',
    answer:
      'Eligible creators will be able to manage available earnings and withdrawal methods through Withdrawal Management.',
  },
  {
    category: 'Safety',
    question: 'How do I report inappropriate content?',
    answer:
      'Use the available reporting options on content to notify VYNIX about material that may violate platform guidelines.',
  },
  {
    category: 'Safety',
    question: 'How do I secure my account?',
    answer:
      'Use a strong, unique password and keep your account verification details private. Review the Security section in your Menu.',
  },
];

export default function HelpCentreScreen() {
  const router = useRouter();

  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

  const filteredFAQs = useMemo(() => {
    return faqs.filter((faq) => {
      const matchesCategory =
        activeCategory === 'All' ||
        faq.category === activeCategory;

      const matchesSearch =
        faq.question.toLowerCase().includes(search.toLowerCase()) ||
        faq.answer.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const handleContact = () => {
    Alert.alert(
      'Contact VYNIX Support',
      'Our support contact service will be connected here. You can also report a problem through the Support section.',
      [{ text: 'OK', style: 'default' }]
    );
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
          <Ionicons
            name="arrow-back"
            size={24}
            color="#111111"
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          Help Centre
        </Text>

        <View style={styles.headerRight} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.hero}>
          <View style={styles.heroIcon}>
            <Ionicons
              name="headset-outline"
              size={30}
              color="#EC4899"
            />
          </View>

          <Text style={styles.heroTitle}>
            How can we help?
          </Text>

          <Text style={styles.heroDescription}>
            Find answers, explore help topics and get the support you need.
          </Text>
        </View>

        <View style={styles.searchContainer}>
          <Ionicons
            name="search-outline"
            size={21}
            color="#888888"
          />

          <TextInput
            style={styles.searchInput}
            placeholder="Search for help..."
            placeholderTextColor="#999999"
            value={search}
            onChangeText={(text) => {
              setSearch(text);
              setExpandedFAQ(null);
            }}
            returnKeyType="search"
          />

          {search.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearch('')}
            >
              <Ionicons
                name="close-circle"
                size={20}
                color="#999999"
              />
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Browse Topics
          </Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryContainer}
        >
          {categories.map((category) => {
            const selected = activeCategory === category;

            return (
              <TouchableOpacity
                key={category}
                activeOpacity={0.8}
                onPress={() => {
                  setActiveCategory(category);
                  setExpandedFAQ(null);
                }}
                style={[
                  styles.categoryButton,
                  selected && styles.categoryButtonActive,
                ]}
              >
                <Text
                  style={[
                    styles.categoryText,
                    selected && styles.categoryTextActive,
                  ]}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={styles.faqHeader}>
          <Text style={styles.sectionTitle}>
            Frequently Asked Questions
          </Text>

          <Text style={styles.faqCount}>
            {filteredFAQs.length} topics
          </Text>
        </View>

        <View style={styles.faqCard}>
          {filteredFAQs.length > 0 ? (
            filteredFAQs.map((faq, index) => {
              const isExpanded = expandedFAQ === index;

              return (
                <View
                  key={faq.question}
                  style={[
                    styles.faqItem,
                    index !== filteredFAQs.length - 1 &&
                      styles.faqBorder,
                  ]}
                >
                  <TouchableOpacity
                    style={styles.questionButton}
                    activeOpacity={0.7}
                    onPress={() =>
                      setExpandedFAQ(
                        isExpanded ? null : index
                      )
                    }
                  >
                    <View style={styles.questionContent}>
                      <Text style={styles.questionText}>
                        {faq.question}
                      </Text>

                      <Text style={styles.questionCategory}>
                        {faq.category}
                      </Text>
                    </View>

                    <Ionicons
                      name={
                        isExpanded
                          ? 'remove-circle-outline'
                          : 'add-circle-outline'
                      }
                      size={23}
                      color={isExpanded ? '#EC4899' : '#777777'}
                    />
                  </TouchableOpacity>

                  {isExpanded && (
                    <View style={styles.answerContainer}>
                      <Text style={styles.answerText}>
                        {faq.answer}
                      </Text>
                    </View>
                  )}
                </View>
              );
            })
          ) : (
            <View style={styles.emptyState}>
              <Ionicons
                name="search-outline"
                size={32}
                color="#BBBBBB"
              />

              <Text style={styles.emptyTitle}>
                No results found
              </Text>

              <Text style={styles.emptyDescription}>
                Try another search or select a different category.
              </Text>

              <TouchableOpacity
                onPress={() => {
                  setSearch('');
                  setActiveCategory('All');
                }}
              >
                <Text style={styles.clearSearch}>
                  Clear Search
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        <View style={styles.supportCard}>
          <View style={styles.supportIcon}>
            <Ionicons
              name="chatbubbles-outline"
              size={25}
              color="#EC4899"
            />
          </View>

          <View style={styles.supportTextContainer}>
            <Text style={styles.supportTitle}>
              Still need help?
            </Text>

            <Text style={styles.supportDescription}>
              Our support team is here to help you.
            </Text>
          </View>

          <TouchableOpacity
            style={styles.contactButton}
            activeOpacity={0.8}
            onPress={handleContact}
          >
            <Text style={styles.contactButtonText}>
              Get Help
            </Text>

            <Ionicons
              name="arrow-forward"
              size={16}
              color="#FFFFFF"
            />
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerBrand}>
            VYNIX
          </Text>

          <Text style={styles.footerText}>
            Redefining the Digital World.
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
    borderBottomColor: '#F1F1F1',
  },

  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111111',
  },

  headerRight: {
    width: 40,
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 35,
  },

  hero: {
    alignItems: 'center',
    paddingTop: 30,
    paddingBottom: 24,
  },

  heroIcon: {
    width: 64,
    height: 64,
    borderRadius: 22,
    backgroundColor: '#FFF0F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },

  heroTitle: {
    fontSize: 25,
    fontWeight: '900',
    color: '#111111',
    letterSpacing: -0.6,
  },

  heroDescription: {
    fontSize: 13,
    color: '#858585',
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 8,
    paddingHorizontal: 12,
  },

  searchContainer: {
    height: 52,
    backgroundColor: '#F5F5F5',
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 28,
  },

  searchInput: {
    flex: 1,
    marginLeft: 11,
    fontSize: 14,
    color: '#111111',
    height: '100%',
  },

  sectionHeader: {
    marginBottom: 14,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#151515',
    letterSpacing: -0.3,
  },

  categoryContainer: {
    paddingBottom: 25,
    gap: 9,
  },

  categoryButton: {
    paddingHorizontal: 18,
    height: 38,
    borderRadius: 22,
    backgroundColor: '#F4F4F4',
    alignItems: 'center',
    justifyContent: 'center',
  },

  categoryButtonActive: {
    backgroundColor: '#EC4899',
  },

  categoryText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#666666',
  },

  categoryTextActive: {
    color: '#FFFFFF',
  },

  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },

  faqCount: {
    fontSize: 11,
    color: '#999999',
    fontWeight: '600',
  },

  faqCard: {
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 15,
    paddingHorizontal: 15,
    backgroundColor: '#FFFFFF',
  },

  faqItem: {
    paddingVertical: 17,
  },

  faqBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },

  questionButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  questionContent: {
    flex: 1,
    paddingRight: 12,
  },

  questionText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#191919',
    lineHeight: 20,
  },

  questionCategory: {
    fontSize: 10,
    color: '#EC4899',
    fontWeight: '700',
    marginTop: 5,
  },

  answerContainer: {
    paddingTop: 12,
    paddingRight: 12,
  },

  answerText: {
    fontSize: 12,
    color: '#777777',
    lineHeight: 20,
  },

  emptyState: {
    alignItems: 'center',
    paddingVertical: 35,
    paddingHorizontal: 15,
  },

  emptyTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#222222',
    marginTop: 12,
  },

  emptyDescription: {
    fontSize: 12,
    color: '#888888',
    textAlign: 'center',
    lineHeight: 19,
    marginTop: 6,
  },

  clearSearch: {
    color: '#EC4899',
    fontWeight: '800',
    fontSize: 12,
    marginTop: 14,
  },

  supportCard: {
    marginTop: 28,
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#FFF5F9',
    borderWidth: 1,
    borderColor: '#FCE3EF',
  },

  supportIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  supportTextContainer: {
    marginBottom: 15,
  },

  supportTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#171717',
  },

  supportDescription: {
    fontSize: 12,
    color: '#888888',
    marginTop: 5,
  },

  contactButton: {
    height: 45,
    borderRadius: 11,
    backgroundColor: '#EC4899',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },

  contactButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },

  footer: {
    alignItems: 'center',
    paddingTop: 30,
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
});