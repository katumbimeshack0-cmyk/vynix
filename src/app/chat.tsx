import React, { useState, useRef, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

type Message = {
  id: string;
  text: string;
  sender: 'buyer' | 'seller';
  time: string;
};

export default function ChatScreen() {
  const insets = useSafeAreaInsets();
  const listRef = useRef<FlatList<Message>>(null);

  const {
    sellerName,
    productName,
    productPrice,
  } = useLocalSearchParams<{
    sellerName?: string;
    productName?: string;
    productPrice?: string;
  }>();

  const [messageText, setMessageText] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    if (messages.length > 0) {
      listRef.current?.scrollToEnd({ animated: true });
    }
  }, [messages]);

  const sendMessage = () => {
    const trimmedMessage = messageText.trim();

    if (!trimmedMessage) return;

    const newMessage: Message = {
      id: `${Date.now()}`,
      text: trimmedMessage,
      sender: 'buyer',
      time: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setMessages((previous) => [...previous, newMessage]);
    setMessageText('');
  };

  const formattedPrice = Number(productPrice || 0).toLocaleString('en-KE');

  const renderMessage = ({ item }: { item: Message }) => {
    const isBuyer = item.sender === 'buyer';

    return (
      <View
        style={[
          styles.messageRow,
          isBuyer ? styles.buyerMessageRow : styles.sellerMessageRow,
        ]}
      >
        <View
          style={[
            styles.messageBubble,
            isBuyer ? styles.buyerBubble : styles.sellerBubble,
          ]}
        >
          <Text
            style={[
              styles.messageText,
              isBuyer ? styles.buyerMessageText : styles.sellerMessageText,
            ]}
          >
            {item.text}
          </Text>

          <Text
            style={[
              styles.messageTime,
              isBuyer ? styles.buyerMessageTime : styles.sellerMessageTime,
            ]}
          >
            {item.time}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <StatusBar style="dark" />

      <Stack.Screen options={{ headerShown: false }} />

      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* CHAT HEADER */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
            activeOpacity={0.7}
          >
            <Ionicons name="arrow-back" size={23} color="#111111" />
          </TouchableOpacity>

          <View style={styles.sellerAvatar}>
            <Ionicons name="storefront-outline" size={23} color="#EC4899" />
          </View>

          <View style={styles.headerInfo}>
            <Text style={styles.sellerName} numberOfLines={1}>
              {sellerName || 'VYNIX Seller'}
            </Text>

            <Text style={styles.sellerStatus}>
              Seller on VYNIX
            </Text>
          </View>

          <TouchableOpacity
            style={styles.headerMore}
            activeOpacity={0.7}
            onPress={() => {}}
          >
            <Ionicons name="ellipsis-vertical" size={21} color="#111111" />
          </TouchableOpacity>
        </View>

        {/* PRODUCT ENQUIRY */}
        {productName ? (
          <View style={styles.productCard}>
            <View style={styles.productIcon}>
              <Ionicons name="pricetag-outline" size={22} color="#EC4899" />
            </View>

            <View style={styles.productInfo}>
              <Text style={styles.productLabel}>PRODUCT ENQUIRY</Text>

              <Text style={styles.productName} numberOfLines={1}>
                {productName}
              </Text>

              <Text style={styles.productPrice}>
                KSh {formattedPrice}
              </Text>
            </View>
          </View>
        ) : null}

        {/* CONVERSATION */}
        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderMessage}
          style={styles.messageList}
          contentContainerStyle={[
            styles.messageContent,
            messages.length === 0 && styles.emptyMessageContent,
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <View style={styles.emptyIcon}>
                <Ionicons
                  name="chatbubble-ellipses-outline"
                  size={30}
                  color="#EC4899"
                />
              </View>

              <Text style={styles.emptyTitle}>
                Start a conversation
              </Text>

              <Text style={styles.emptyDescription}>
                Send a message to the seller to ask about this product.
              </Text>
            </View>
          }
        />

        {/* MESSAGE COMPOSER */}
        <View
          style={[
            styles.composerContainer,
            { paddingBottom: Math.max(insets.bottom, 10) },
          ]}
        >
          <View style={styles.composer}>
            <TextInput
              style={styles.messageInput}
              placeholder="Message..."
              placeholderTextColor="#999999"
              value={messageText}
              onChangeText={setMessageText}
              multiline
              maxLength={2000}
              textAlignVertical="center"
              returnKeyType="default"
            />

            <TouchableOpacity
              style={[
                styles.sendButton,
                !messageText.trim() && styles.sendButtonDisabled,
              ]}
              onPress={sendMessage}
              disabled={!messageText.trim()}
              activeOpacity={0.8}
            >
              <Ionicons name="arrow-up" size={21} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  keyboardContainer: {
    flex: 1,
  },
  header: {
    height: 62,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  backButton: {
    width: 38,
    height: 44,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  sellerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF1F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerInfo: {
    flex: 1,
    marginLeft: 11,
  },
  sellerName: {
    color: '#111111',
    fontSize: 15,
    fontWeight: '700',
  },
  sellerStatus: {
    color: '#888888',
    fontSize: 11,
    marginTop: 3,
  },
  headerMore: {
    width: 38,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },
  productCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 14,
    padding: 12,
    backgroundColor: '#FAFAFA',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },
  productIcon: {
    width: 43,
    height: 43,
    borderRadius: 9,
    backgroundColor: '#FFF0F6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  productInfo: {
    flex: 1,
    marginLeft: 12,
  },
  productLabel: {
    color: '#999999',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.8,
  },
  productName: {
    color: '#111111',
    fontSize: 13,
    fontWeight: '700',
    marginTop: 4,
  },
  productPrice: {
    color: '#EC4899',
    fontSize: 12,
    fontWeight: '700',
    marginTop: 3,
  },
  messageList: {
    flex: 1,
  },
  messageContent: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 20,
  },
  emptyMessageContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  emptyState: {
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  emptyIcon: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: '#FFF1F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 17,
  },
  emptyTitle: {
    color: '#111111',
    fontSize: 16,
    fontWeight: '700',
  },
  emptyDescription: {
    color: '#888888',
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: 8,
  },
  messageRow: {
    width: '100%',
    marginBottom: 12,
    flexDirection: 'row',
  },
  buyerMessageRow: {
    justifyContent: 'flex-end',
  },
  sellerMessageRow: {
    justifyContent: 'flex-start',
  },
  messageBubble: {
    maxWidth: '82%',
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 15,
  },
  buyerBubble: {
    backgroundColor: '#EC4899',
    borderBottomRightRadius: 4,
  },
  sellerBubble: {
    backgroundColor: '#F2F2F2',
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 14,
    lineHeight: 20,
  },
  buyerMessageText: {
    color: '#FFFFFF',
  },
  sellerMessageText: {
    color: '#111111',
  },
  messageTime: {
    fontSize: 9,
    marginTop: 5,
    textAlign: 'right',
  },
  buyerMessageTime: {
    color: '#FFE5F0',
  },
  sellerMessageTime: {
    color: '#888888',
  },
  composerContainer: {
    paddingHorizontal: 13,
    paddingTop: 11,
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
    backgroundColor: '#FFFFFF',
  },
  composer: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 25,
    paddingLeft: 17,
    paddingRight: 5,
  },
  messageInput: {
    flex: 1,
    color: '#111111',
    fontSize: 14,
    minHeight: 44,
    maxHeight: 105,
    paddingTop: 10,
    paddingBottom: 10,
  },
  sendButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#EC4899',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: '#D6D6D6',
  },
});