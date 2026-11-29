import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import { Stack, router, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  getCartItems,
  removeCartItem,
  CartItem,
} from '../cart-storage';

export default function CartScreen() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  useFocusEffect(
    useCallback(() => {
      let active = true;

      const loadCart = async () => {
        const items = await getCartItems();

        if (active) {
          setCartItems(items);
        }
      };

      loadCart();

      return () => {
        active = false;
      };
    }, [])
  );

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleRemove = (id: string) => {
    Alert.alert(
      'Remove Product',
      'Are you sure you want to remove this product from your cart?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            await removeCartItem(id);
            const updatedCart = await getCartItems();
            setCartItems(updatedCart);
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView
      style={styles.container}
      edges={['top', 'bottom', 'left', 'right']}
    >
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar style="dark" />

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={23} color="#111111" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>MY CART</Text>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.introSection}>
          <Text style={styles.title}>Shopping Cart</Text>
          <Text style={styles.subtitle}>
            Review the products you want to purchase.
          </Text>
        </View>

        {cartItems.length === 0 ? (
          <View style={styles.emptySection}>
            <View style={styles.emptyIcon}>
              <Ionicons
                name="cart-outline"
                size={36}
                color="#EC4899"
              />
            </View>

            <Text style={styles.emptyTitle}>
              Your cart is empty
            </Text>

            <Text style={styles.emptyDescription}>
              Products you add to your cart will appear here.
              Start exploring the VYNIX marketplace.
            </Text>

            <TouchableOpacity
              style={styles.shopButton}
              onPress={() => router.push('/shop')}
              activeOpacity={0.85}
            >
              <Text style={styles.shopButtonText}>
                Explore VYNIX Shop
              </Text>

              <Ionicons
                name="arrow-forward"
                size={17}
                color="#FFFFFF"
              />
            </TouchableOpacity>
          </View>
        ) : (
          <View>
            <Text style={styles.itemCount}>
              {cartItems.length} {cartItems.length === 1 ? 'ITEM' : 'ITEMS'}
            </Text>

            {cartItems.map((item) => (
              <View key={item.id} style={styles.productCard}>
                {item.image ? (
                  <Image
                    source={{ uri: item.image }}
                    style={styles.productImage}
                    resizeMode="cover"
                  />
                ) : (
                  <View style={styles.productImagePlaceholder}>
                    <Ionicons
                      name="pricetag-outline"
                      size={30}
                      color="#EC4899"
                    />
                  </View>
                )}

                <View style={styles.productInfo}>
                  <Text style={styles.productName} numberOfLines={2}>
                    {item.name}
                  </Text>

                  <Text style={styles.sellerName}>
                    {item.sellerName || 'VYNIX Seller'}
                  </Text>

                  <Text style={styles.productPrice}>
                    KSh {item.price.toLocaleString('en-KE')}
                  </Text>

                  <Text style={styles.quantity}>
                    Quantity: {item.quantity}
                  </Text>
                </View>

                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => handleRemove(item.id)}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name="trash-outline"
                    size={19}
                    color="#E04468"
                  />
                </TouchableOpacity>
              </View>
            ))}

            <View style={styles.totalCard}>
              <Text style={styles.totalLabel}>Subtotal</Text>

              <Text style={styles.totalPrice}>
                KSh {total.toLocaleString('en-KE')}
              </Text>

              <View style={styles.totalDivider} />

              <Text style={styles.totalNote}>
                Delivery charges and final payment will be calculated
                during checkout.
              </Text>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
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
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  backButton: {
    width: 42,
    height: 42,
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    textAlign: 'center',
    color: '#111111',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 1,
  },
  headerSpacer: {
    width: 42,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingBottom: 35,
  },
  introSection: {
    paddingTop: 27,
    paddingBottom: 22,
  },
  title: {
    color: '#111111',
    fontSize: 27,
    fontWeight: '800',
  },
  subtitle: {
    color: '#777777',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8,
  },
  emptySection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingBottom: 65,
  },
  emptyIcon: {
    width: 76,
    height: 76,
    borderRadius: 23,
    backgroundColor: '#FFF1F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    color: '#171717',
    fontSize: 18,
    fontWeight: '800',
    marginTop: 22,
  },
  emptyDescription: {
    color: '#888888',
    fontSize: 13,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 10,
  },
  shopButton: {
    height: 48,
    paddingHorizontal: 22,
    borderRadius: 12,
    backgroundColor: '#EC4899',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 25,
    gap: 10,
  },
  shopButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  itemCount: {
    color: '#888888',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 14,
  },
  productCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 13,
    padding: 12,
    marginBottom: 13,
    alignItems: 'center',
  },
  productImage: {
    width: 86,
    height: 95,
    borderRadius: 10,
    backgroundColor: '#F7F7F7',
  },
  productImagePlaceholder: {
    width: 86,
    height: 95,
    borderRadius: 10,
    backgroundColor: '#FFF1F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  productInfo: {
    flex: 1,
    marginLeft: 13,
  },
  productName: {
    color: '#171717',
    fontSize: 14,
    fontWeight: '700',
  },
  sellerName: {
    color: '#888888',
    fontSize: 11,
    marginTop: 5,
  },
  productPrice: {
    color: '#EC4899',
    fontSize: 15,
    fontWeight: '800',
    marginTop: 8,
  },
  quantity: {
    color: '#777777',
    fontSize: 11,
    marginTop: 5,
  },
  removeButton: {
    width: 34,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },
  totalCard: {
    backgroundColor: '#FAFAFA',
    borderRadius: 13,
    padding: 18,
    marginTop: 12,
    marginBottom: 20,
  },
  totalLabel: {
    color: '#555555',
    fontSize: 13,
    fontWeight: '600',
  },
  totalPrice: {
    color: '#111111',
    fontSize: 23,
    fontWeight: '800',
    marginTop: 8,
  },
  totalDivider: {
    height: 1,
    backgroundColor: '#EAEAEA',
    marginVertical: 15,
  },
  totalNote: {
    color: '#888888',
    fontSize: 11,
    lineHeight: 18,
  },
});