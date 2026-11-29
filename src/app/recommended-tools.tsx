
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

type ToolItem = {
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
};

const toolSections: {
  title: string;
  items: ToolItem[];
}[] = [
  {
    title: 'CONTENT CREATION',
    items: [
      {
        title: 'Content Ideas',
        description: 'Discover ideas for your next post.',
        icon: 'bulb-outline',
      },
      {
        title: 'Hashtag Suggestions',
        description: 'Find relevant hashtags for your content.',
        icon: 'pricetag-outline',
      },
      {
        title: 'Sound Library',
        description: 'Explore sounds for your videos.',
        icon: 'musical-notes-outline',
      },
    ],
  },
  {
    title: 'AUDIENCE GROWTH',
    items: [
      {
        title: 'Best Time to Post',
        description: 'Understand when your audience is active.',
        icon: 'time-outline',
      },
      {
        title: 'Audience Insights',
        description: 'Learn more about your followers.',
        icon: 'people-outline',
      },
      {
        title: 'Content Performance',
        description: 'Identify opportunities to improve your posts.',
        icon: 'trending-up-outline',
      },
    ],
  },
  {
    title: 'CREATOR RESOURCES',
    items: [
      {
        title: 'Creator Guidelines',
        description: 'Learn how to create quality content.',
        icon: 'document-text-outline',
      },
      {
        title: 'Growth Tips',
        description: 'Explore strategies to grow your presence.',
        icon: 'rocket-outline',
      },
      {
        title: 'Creator Support',
        description: 'Get help with your creator activities.',
        icon: 'headset-outline',
      },
    ],
  },
];

export default function RecommendedToolsScreen() {
  const router = useRouter();

  const handleToolPress = (title: string) => {
    Alert.alert(
      title,
      'This creator tool will be available in a future VYNIX update.'
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={23} color="#111111" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Recommended Tools</Text>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.intro}>
          <Text style={styles.heading}>Creator tools</Text>
          <Text style={styles.subtitle}>
            Everything you need to create better content,
            understand your audience and grow on VYNIX.
          </Text>
        </View>

        <TouchableOpacity
          style={styles.featuredCard}
          activeOpacity={0.85}
          onPress={() => handleToolPress('Creator Resources')}
        >
          <View style={styles.featuredTop}>
            <View style={styles.featuredIcon}>
              <Ionicons
                name="sparkles-outline"
                size={23}
                color="#EC4899"
              />
            </View>

            <Text style={styles.featuredLabel}>VYNIX CREATOR</Text>
          </View>

          <Text style={styles.featuredTitle}>
            Build your creator journey
          </Text>

          <Text style={styles.featuredDescription}>
            Explore resources and tools designed to help you
            improve your content and reach more people.
          </Text>

          <View style={styles.exploreRow}>
            <Text style={styles.exploreText}>Explore resources</Text>
            <Ionicons
              name="arrow-forward"
              size={17}
              color="#EC4899"
            />
          </View>
        </TouchableOpacity>

        {toolSections.map((section) => (
          <View key={section.title} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>

            <View style={styles.toolList}>
              {section.items.map((item, index) => (
                <TouchableOpacity
                  key={item.title}
                  style={[
                    styles.toolRow,
                    index !== section.items.length - 1 &&
                      styles.toolDivider,
                  ]}
                  activeOpacity={0.7}
                  onPress={() => handleToolPress(item.title)}
                >
                  <View style={styles.toolIcon}>
                    <Ionicons
                      name={item.icon}
                      size={22}
                      color="#333333"
                    />
                  </View>

                  <View style={styles.toolInfo}>
                    <Text style={styles.toolTitle}>{item.title}</Text>
                    <Text style={styles.toolDescription}>
                      {item.description}
                    </Text>
                  </View>

                  <Ionicons
                    name="chevron-forward"
                    size={19}
                    color="#AAAAAA"
                  />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        <View style={styles.footer}>
          <Text style={styles.footerTitle}>More tools coming soon</Text>
          <Text style={styles.footerDescription}>
            VYNIX will continue introducing tools to support
            creators at every stage of their journey.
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
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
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
    paddingHorizontal: 18,
    paddingBottom: 35,
  },
  intro: {
    marginTop: 25,
    marginBottom: 21,
  },
  heading: {
    fontSize: 24,
    fontWeight: '800',
    color: '#111111',
  },
  subtitle: {
    fontSize: 13,
    color: '#777777',
    lineHeight: 20,
    marginTop: 7,
  },
  featuredCard: {
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 13,
    padding: 17,
    marginBottom: 29,
    backgroundColor: '#FFFFFF',
  },
  featuredTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  featuredIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#FFF0F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  featuredLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#EC4899',
    letterSpacing: 1,
  },
  featuredTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111111',
    marginTop: 17,
  },
  featuredDescription: {
    fontSize: 12,
    lineHeight: 19,
    color: '#777777',
    marginTop: 7,
  },
  exploreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginTop: 17,
  },
  exploreText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#EC4899',
  },
  section: {
    marginBottom: 26,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '800',
    color: '#888888',
    letterSpacing: 0.9,
    marginBottom: 11,
  },
  toolList: {
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
  },
  toolRow: {
    minHeight: 75,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
    gap: 12,
  },
  toolDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  toolIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#F6F6F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  toolInfo: {
    flex: 1,
  },
  toolTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#222222',
  },
  toolDescription: {
    fontSize: 11,
    color: '#888888',
    marginTop: 5,
    lineHeight: 16,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
    paddingTop: 20,
    marginTop: 2,
  },
  footerTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#222222',
  },
  footerDescription: {
    fontSize: 12,
    lineHeight: 19,
    color: '#888888',
    marginTop: 6,
  },
});
