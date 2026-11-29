import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Switch,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const PINK = '#EC4899';

type CommentOption = 'Everyone' | 'Followers' | 'Friends' | 'Nobody';

export default function CommentSettingsScreen() {
  const router = useRouter();

  const [commentPermission, setCommentPermission] =
    useState<CommentOption>('Everyone');

  const [filterSpam, setFilterSpam] = useState(true);
  const [filterOffensive, setFilterOffensive] = useState(true);
  const [keywordFilter, setKeywordFilter] = useState(false);
  const [reviewFiltered, setReviewFiltered] = useState(true);

  const [selectedKeywords, setSelectedKeywords] = useState<string[]>([]);

  const options: CommentOption[] = [
    'Everyone',
    'Followers',
    'Friends',
    'Nobody',
  ];

  const choosePermission = () => {
    Alert.alert(
      'Who can comment?',
      'Choose who can comment on your videos.',
      [
        ...options.map(option => ({
          text: option,
          onPress: () => setCommentPermission(option),
        })),
        { text: 'Cancel', style: 'cancel' as const },
      ],
    );
  };

  const toggleKeyword = () => {
    Alert.prompt(
      'Add filtered keyword',
      'Enter a word you want VYNIX to filter from comments.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Add',
          onPress: (value?: string) => {
            const keyword = value?.trim().toLowerCase();

            if (!keyword) return;

            if (selectedKeywords.includes(keyword)) {
              Alert.alert('Already added', 'This keyword is already in your list.');
              return;
            }

            setSelectedKeywords(current => [...current, keyword]);
            setKeywordFilter(true);
          },
        },
      ],
      'plain-text',
    );
  };

  const removeKeyword = (keyword: string) => {
    setSelectedKeywords(current =>
      current.filter(item => item !== keyword),
    );
  };

  const toggleRow = (
    title: string,
    description: string,
    value: boolean,
    onChange: (value: boolean) => void,
  ) => (
    <View style={styles.settingRow}>
      <View style={styles.settingText}>
        <Text style={styles.settingTitle}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>

      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ false: '#D8D8D8', true: '#F5B4D5' }}
        thumbColor={value ? PINK : '#FFFFFF'}
      />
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

        <Text style={styles.headerTitle}>Comments</Text>

        <View style={styles.headerSpace} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.intro}>
          <View style={styles.iconCircle}>
            <Ionicons
              name="chatbubble-ellipses-outline"
              size={30}
              color={PINK}
            />
          </View>

          <Text style={styles.heading}>Comment controls</Text>

          <Text style={styles.introText}>
            Manage who can comment on your videos and how unwanted
            comments are filtered.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>WHO CAN COMMENT</Text>

        <TouchableOpacity
          style={styles.permissionRow}
          onPress={choosePermission}
          activeOpacity={0.7}
        >
          <View style={styles.settingText}>
            <Text style={styles.settingTitle}>Allow comments from</Text>
            <Text style={styles.description}>
              Choose who can comment on your videos.
            </Text>
          </View>

          <Text style={styles.selectedValue}>{commentPermission}</Text>

          <Ionicons name="chevron-forward" size={18} color="#AAAAAA" />
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>COMMENT FILTERS</Text>

        {toggleRow(
          'Filter unwanted comments',
          'Automatically identify potentially unwanted comments.',
          filterSpam,
          setFilterSpam,
        )}

        {toggleRow(
          'Filter offensive comments',
          'Help filter comments that may contain offensive language.',
          filterOffensive,
          setFilterOffensive,
        )}

        {toggleRow(
          'Filter by keywords',
          'Filter comments containing words you choose.',
          keywordFilter,
          setKeywordFilter,
        )}

        {toggleRow(
          'Review filtered comments',
          'Keep filtered comments available for your review.',
          reviewFiltered,
          setReviewFiltered,
        )}

        <Text style={styles.sectionTitle}>KEYWORD MANAGEMENT</Text>

        <TouchableOpacity
          style={styles.addKeywordButton}
          onPress={toggleKeyword}
          activeOpacity={0.8}
        >
          <Ionicons name="add-circle-outline" size={21} color={PINK} />

          <Text style={styles.addKeywordText}>Add keyword</Text>
        </TouchableOpacity>

        {selectedKeywords.length > 0 && (
          <View style={styles.keywordList}>
            {selectedKeywords.map(keyword => (
              <View key={keyword} style={styles.keywordChip}>
                <Text style={styles.keywordText}>{keyword}</Text>

                <TouchableOpacity
                  onPress={() => removeKeyword(keyword)}
                >
                  <Ionicons name="close-circle" size={18} color="#888888" />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

        <TouchableOpacity
          style={styles.reviewRow}
          onPress={() =>
            Alert.alert(
              'Filtered comments',
              'Your filtered comment review list will be available when VYNIX comment services are connected.',
            )
          }
        >
          <View style={styles.settingText}>
            <Text style={styles.settingTitle}>Filtered comments</Text>
            <Text style={styles.description}>
              Review comments that have been filtered.
            </Text>
          </View>

          <Ionicons name="chevron-forward" size={19} color="#AAAAAA" />
        </TouchableOpacity>

        <View style={styles.infoCard}>
          <Ionicons
            name="information-circle-outline"
            size={21}
            color="#7C3AED"
          />

          <Text style={styles.infoText}>
            These controls currently work as a local preview. Actual
            comment permissions, automatic moderation and permanent
            settings require VYNIX backend integration.
          </Text>
        </View>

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
  headerSpace: {
    width: 36,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 35,
  },
  intro: {
    alignItems: 'center',
    paddingTop: 30,
    paddingBottom: 28,
  },
  iconCircle: {
    width: 68,
    height: 68,
    borderRadius: 22,
    backgroundColor: '#FFF0F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  heading: {
    fontSize: 21,
    fontWeight: '800',
    color: '#111111',
  },
  introText: {
    fontSize: 13,
    lineHeight: 20,
    color: '#777777',
    textAlign: 'center',
    marginTop: 8,
    paddingHorizontal: 10,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    color: '#888888',
    marginTop: 22,
    marginBottom: 8,
  },
  permissionRow: {
    minHeight: 75,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  settingRow: {
    minHeight: 76,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    paddingVertical: 12,
  },
  settingText: {
    flex: 1,
    paddingRight: 10,
  },
  settingTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#222222',
  },
  description: {
    fontSize: 12,
    lineHeight: 18,
    color: '#888888',
    marginTop: 4,
  },
  selectedValue: {
    fontSize: 13,
    fontWeight: '600',
    color: PINK,
    marginRight: 8,
  },
  addKeywordButton: {
    minHeight: 55,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  addKeywordText: {
    fontSize: 14,
    fontWeight: '600',
    color: PINK,
    marginLeft: 10,
  },
  keywordList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 12,
  },
  keywordChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F6F6F6',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginRight: 8,
    marginBottom: 8,
  },
  keywordText: {
    fontSize: 12,
    color: '#444444',
    marginRight: 7,
  },
  reviewRow: {
    minHeight: 75,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    marginTop: 12,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#F8F5FF',
    borderRadius: 12,
    padding: 14,
    marginTop: 25,
  },
  infoText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 19,
    color: '#666666',
    marginLeft: 10,
  },
  footer: {
    textAlign: 'center',
    fontSize: 11,
    color: '#AAAAAA',
    marginTop: 27,
  },
});