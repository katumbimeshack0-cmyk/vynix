import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const PINK = '#EC4899';
const PURPLE = '#7C3AED';

type Message = {
  id: string;
  text: string;
  sender: 'user' | 'assistant';
  time: string;
};

const suggestions = [
  'I cannot log in',
  'My video will not upload',
  'How does VYNIX Wallet work?',
  'How can I earn on VYNIX?',
];

function getSupportResponse(question: string): string {
  const text = question.toLowerCase();

  if (
    text.includes('login') ||
    text.includes('log in') ||
    text.includes('password') ||
    text.includes('account')
  ) {
    return 'I can help with account access. First, check that your internet connection is working and that you are using the correct login details. If you forgot your password, use the password recovery option on the login screen. If the problem continues, you can report it to our support team through the Help Centre.';
  }

  if (
    text.includes('video') ||
    text.includes('upload') ||
    text.includes('post')
  ) {
    return 'Let us troubleshoot your video upload. Check your internet connection, make sure the video format is supported, and confirm that your device has enough storage. You can also try closing and reopening VYNIX. If the upload still fails, report the issue through the Help Centre.';
  }

  if (
    text.includes('wallet') ||
    text.includes('coin') ||
    text.includes('payment') ||
    text.includes('mpesa') ||
    text.includes('m-pesa')
  ) {
    return 'VYNIX Wallet is designed to help users manage their platform balance and transactions. The planned wallet features include transaction history, getting VYNIX Coins and M-Pesa support for Kenya. For a payment that has not appeared, keep your transaction reference and contact support.';
  }

  if (
    text.includes('earn') ||
    text.includes('monetization') ||
    text.includes('monetisation') ||
    text.includes('creator') ||
    text.includes('gift')
  ) {
    return 'VYNIX is building creator opportunities through monetization, gifts, live rewards and fan tips. Access to earning features may depend on eligibility and platform requirements. Visit VYNIX Studio and Monetization to explore the available tools.';
  }

  if (
    text.includes('live') ||
    text.includes('stream')
  ) {
    return 'If you are having trouble with LIVE, check your internet connection and make sure VYNIX has permission to access your camera and microphone. Some LIVE features may also require account eligibility.';
  }

  if (
    text.includes('report') ||
    text.includes('problem') ||
    text.includes('support') ||
    text.includes('human') ||
    text.includes('person')
  ) {
    return 'I can guide you through common problems. If you need further assistance, you can visit the VYNIX Help Centre or use Report a Problem to prepare a support report.';
  }

  return 'Thanks for contacting VYNIX Support. I do not have a verified answer for that question yet. Please visit the Help Centre or submit a problem report so the support team can investigate. Our full AI support service will become available after its AI engine is connected.';
}

export default function AIHelpScreen() {
  const router = useRouter();
 const scrollRef = useRef<any>(null);
 const messageIdRef = useRef(0);

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: 'Welcome to VYNIX AI Help. I am here to guide you through common questions and problems with your VYNIX experience. What can I help you with today?',
      time: 'Now',
    },
  ]);

  useEffect(() => {
    scrollRef.current?.scrollToEnd({ animated: true });
  }, [messages, isTyping]);

  const sendMessage = (messageText?: string) => {
    const text = (messageText ?? input).trim();

    if (!text || isTyping) {
      return;
    }

    const userMessage: Message = {
      id: `user-${++messageIdRef.current}`,
      sender: 'user',
      text,
      time: 'Now',
    };

    setMessages((previous) => [...previous, userMessage]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const assistantMessage: Message = {
        id: `assistant-${++messageIdRef.current}`,
        sender: 'assistant',
        text: getSupportResponse(text),
        time: 'Now',
      };

      setMessages((previous) => [...previous, assistantMessage]);
      setIsTyping(false);
    }, 700);
  };

  const clearConversation = () => {
    Alert.alert(
      'Clear conversation',
      'Are you sure you want to clear this conversation?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: () => {
            setMessages([
              {
                id: 'welcome-new',
                sender: 'assistant',
                text: 'Hello again. How can I help you with VYNIX today?',
                time: 'Now',
              },
            ]);
          },
        },
      ]
    );
  };

  const openHelpCentre = () => {
    router.push('/help-centre');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* HEADER */}

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={23} color="#111111" />
        </TouchableOpacity>

        <View style={styles.headerIdentity}>
          <View style={styles.avatar}>
            <Ionicons
              name="sparkles"
              size={21}
              color="#FFFFFF"
            />
          </View>

          <View style={styles.headerDetails}>
            <Text style={styles.headerName}>VYNIX AI Help</Text>

            <View style={styles.headerStatus}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>
                VYNIX Support Assistant
              </Text>
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={styles.moreButton}
          onPress={clearConversation}
          activeOpacity={0.7}
        >
          <Ionicons
            name="ellipsis-horizontal"
            size={23}
            color="#222222"
          />
        </TouchableOpacity>
      </View>

      {/* CHAT */}

      <KeyboardAvoidingView
        style={styles.chatContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 85 : 0}
      >
        <ScrollView
          ref={scrollRef}
          style={styles.chatScroll}
          contentContainerStyle={styles.chatContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* WELCOME CARD */}

          <View style={styles.welcomeCard}>
            <Text style={styles.welcomeTitle}>
              How can we help?
            </Text>

            <Text style={styles.welcomeDescription}>
              Ask us about your account, videos, wallet, creator tools
              or anything related to VYNIX.
            </Text>

            <View style={styles.welcomeDivider} />

            <View style={styles.welcomeFooter}>
              <Ionicons
                name="shield-checkmark-outline"
                size={16}
                color={PURPLE}
              />

              <Text style={styles.welcomeFooterText}>
                VYNIX Official Support
              </Text>
            </View>
          </View>

          {/* MESSAGES */}

          {messages.map((message) => {
            const isUser = message.sender === 'user';

            return (
              <View
                key={message.id}
                style={[
                  styles.messageRow,
                  isUser && styles.userMessageRow,
                ]}
              >
                {!isUser && (
                  <View style={styles.smallAvatar}>
                    <Ionicons
                      name="sparkles"
                      size={15}
                      color="#FFFFFF"
                    />
                  </View>
                )}

                <View
                  style={[
                    styles.messageContent,
                    isUser && styles.userMessageContent,
                  ]}
                >
                  <View
                    style={[
                      styles.messageBubble,
                      isUser
                        ? styles.userBubble
                        : styles.assistantBubble,
                    ]}
                  >
                    <Text
                      style={[
                        styles.messageText,
                        isUser && styles.userMessageText,
                      ]}
                    >
                      {message.text}
                    </Text>
                  </View>

                  <Text
                    style={[
                      styles.messageTime,
                      isUser && styles.userMessageTime,
                    ]}
                  >
                    {message.time}
                  </Text>
                </View>
              </View>
            );
          })}

          {/* TYPING */}

          {isTyping && (
            <View style={styles.typingRow}>
              <View style={styles.smallAvatar}>
                <Ionicons
                  name="sparkles"
                  size={15}
                  color="#FFFFFF"
                />
              </View>

              <View style={styles.typingBubble}>
                <ActivityIndicator
                  size="small"
                  color={PURPLE}
                />

                <Text style={styles.typingText}>
                  Preparing a response...
                </Text>
              </View>
            </View>
          )}

          {/* SUGGESTED QUESTIONS */}

          {messages.length === 1 && (
            <View style={styles.suggestionsSection}>
              <Text style={styles.suggestionsTitle}>
                POPULAR QUESTIONS
              </Text>

              {suggestions.map((suggestion) => (
                <TouchableOpacity
                  key={suggestion}
                  style={styles.suggestionButton}
                  onPress={() => sendMessage(suggestion)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.suggestionText}>
                    {suggestion}
                  </Text>

                  <Ionicons
                    name="arrow-up-outline"
                    size={17}
                    color={PINK}
                  />
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* HELP CENTRE */}

          <TouchableOpacity
            style={styles.helpCentreLink}
            onPress={openHelpCentre}
            activeOpacity={0.7}
          >
            <Ionicons
              name="help-circle-outline"
              size={17}
              color={PINK}
            />

            <Text style={styles.helpCentreText}>
              Visit VYNIX Help Centre
            </Text>

            <Ionicons
              name="chevron-forward"
              size={16}
              color="#999999"
            />
          </TouchableOpacity>
        </ScrollView>

        {/* INPUT AREA */}

        <View style={styles.inputArea}>
          <View style={styles.inputContainer}>
            <TextInput
              value={input}
              onChangeText={setInput}
              placeholder="Ask VYNIX AI Help..."
              placeholderTextColor="#999999"
              style={styles.textInput}
              multiline
              maxLength={1000}
              editable={!isTyping}
              onSubmitEditing={() => sendMessage()}
              returnKeyType="send"
            />

            <TouchableOpacity
              style={[
                styles.sendButton,
                !input.trim() && styles.sendButtonDisabled,
              ]}
              onPress={() => sendMessage()}
              disabled={!input.trim() || isTyping}
              activeOpacity={0.8}
            >
              <Ionicons
                name="arrow-up"
                size={21}
                color="#FFFFFF"
              />
            </TouchableOpacity>
          </View>

          <Text style={styles.disclaimer}>
            VYNIX AI Help preview. Responses may be limited.
          </Text>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  header: {
    height: 65,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },

  backButton: {
    width: 35,
    height: 42,
    justifyContent: 'center',
  },

  headerIdentity: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 5,
  },

  avatar: {
    width: 41,
    height: 41,
    borderRadius: 14,
    backgroundColor: PURPLE,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerDetails: {
    marginLeft: 11,
  },

  headerName: {
    fontSize: 15,
    fontWeight: '800',
    color: '#171717',
  },

  headerStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#9B8BB8',
    marginRight: 6,
  },

  statusText: {
    fontSize: 11,
    color: '#888888',
  },

  moreButton: {
    width: 38,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },

  chatContainer: {
    flex: 1,
  },

  chatScroll: {
    flex: 1,
  },

  chatContent: {
    paddingHorizontal: 17,
    paddingTop: 20,
    paddingBottom: 25,
  },

  welcomeCard: {
    backgroundColor: '#F8F6FC',
    borderRadius: 16,
    padding: 18,
    marginBottom: 26,
  },

  welcomeTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#171717',
  },

  welcomeDescription: {
    fontSize: 13,
    lineHeight: 21,
    color: '#777777',
    marginTop: 8,
  },

  welcomeDivider: {
    height: 1,
    backgroundColor: '#E9E4F0',
    marginVertical: 13,
  },

  welcomeFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },

  welcomeFooterText: {
    fontSize: 11,
    fontWeight: '700',
    color: PURPLE,
  },

  messageRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 17,
  },

  userMessageRow: {
    justifyContent: 'flex-end',
  },

  smallAvatar: {
    width: 29,
    height: 29,
    borderRadius: 10,
    backgroundColor: PURPLE,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    marginBottom: 17,
  },

  messageContent: {
    maxWidth: '82%',
    alignItems: 'flex-start',
  },

  userMessageContent: {
    alignItems: 'flex-end',
  },

  messageBubble: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 17,
  },

  assistantBubble: {
    backgroundColor: '#F2F2F5',
    borderBottomLeftRadius: 5,
  },

  userBubble: {
    backgroundColor: PINK,
    borderBottomRightRadius: 5,
  },

  messageText: {
    fontSize: 13,
    lineHeight: 20,
    color: '#292929',
  },

  userMessageText: {
    color: '#FFFFFF',
  },

  messageTime: {
    fontSize: 10,
    color: '#AAAAAA',
    marginTop: 5,
    marginHorizontal: 3,
  },

  userMessageTime: {
    textAlign: 'right',
  },

  typingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },

  typingBubble: {
    height: 42,
    paddingHorizontal: 13,
    backgroundColor: '#F2F2F5',
    borderRadius: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },

  typingText: {
    fontSize: 11,
    color: '#777777',
  },

  suggestionsSection: {
    marginTop: 8,
    marginBottom: 25,
  },

  suggestionsTitle: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    color: '#999999',
    marginBottom: 12,
  },

  suggestionButton: {
    minHeight: 47,
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 12,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 9,
    backgroundColor: '#FFFFFF',
  },

  suggestionText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#444444',
  },

  helpCentreLink: {
    minHeight: 43,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    marginTop: 5,
  },

  helpCentreText: {
    fontSize: 12,
    fontWeight: '700',
    color: PINK,
  },

  inputArea: {
    paddingHorizontal: 15,
    paddingTop: 11,
    paddingBottom: Platform.OS === 'ios' ? 20 : 12,
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
    backgroundColor: '#FFFFFF',
  },

  inputContainer: {
    minHeight: 49,
    borderRadius: 25,
    backgroundColor: '#F4F4F5',
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 17,
    paddingRight: 6,
  },

  textInput: {
    flex: 1,
    maxHeight: 100,
    fontSize: 13,
    color: '#222222',
    paddingTop: 12,
    paddingBottom: 12,
  },

  sendButton: {
    width: 37,
    height: 37,
    borderRadius: 19,
    backgroundColor: PINK,
    alignItems: 'center',
    justifyContent: 'center',
  },

  sendButtonDisabled: {
    backgroundColor: '#D8D8D8',
  },

  disclaimer: {
    fontSize: 10,
    color: '#AAAAAA',
    textAlign: 'center',
    marginTop: 9,
  },
});