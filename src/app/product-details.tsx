import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { addCartItem } from '../cart-storage';

export default function ProductDetailsScreen() {
  const {
  name,
  price,
  details,
  image,
  sellerName,
  sellerId,
  productId,
} = useLocalSearchParams<{
  name?: string;
  price?: string;
  details?: string;
  image?: string;
  sellerName?: string;
  sellerId?: string;
    productId?: string;
}>();
  const formattedPrice = Number(price || 0).toLocaleString('en-KE');
  const handleAddToCart = async () => {
  const numericPrice = Number(price || 0);

  if (!name || !productId || !Number.isFinite(numericPrice) || numericPrice <= 0) {
    Alert.alert(
      'Product unavailable',
      'This product cannot be added because its information is incomplete.'
    );
    return;
  }

  try {
    await addCartItem({
      id: productId,
      name,
      price: numericPrice,
      quantity: 1,
      details,
      image,
      sellerName,
      sellerId,
    });

    Alert.alert(
      'Added to Cart',
      `${name} has been added to your cart.`,
      [
        { text: 'Continue Shopping', style: 'cancel' },
        {
          text: 'View Cart',
          onPress: () => router.push('/cart'),
        },
      ]
    );
  } catch {
    Alert.alert(
      'Error',
      'Unable to save this product. Please try again.'
    );
  }
};

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <Stack.Screen options={{ headerShown: false }} />

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color="#111111" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Product Details</Text>

        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.productImage}>
  {image ? (
    <Image
      source={{ uri: image }}
      style={styles.productImageContent}
      resizeMode="cover"
    />
  ) : (
    <Ionicons
      name="pricetag-outline"
      size={65}
      color="#EC4899"
    />
  )}
</View>

        <View style={styles.productInfo}>
          <Text style={styles.productLabel}>VYNIX PRODUCT</Text>

          <Text style={styles.productName}>
            {name || 'Product'}
          </Text>

          <Text style={styles.productPrice}>
            KSh {formattedPrice}
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.descriptionSection}>
          <Text style={styles.sectionTitle}>
            Product Description
          </Text>

          <Text style={styles.description}>
            {details || 'No additional product description provided.'}
          </Text>
        </View>

        <View style={styles.infoCard}>
          <Ionicons
            name="shield-checkmark-outline"
            size={21}
            color="#EC4899"
          />

          <View style={styles.infoTextContainer}>
            <Text style={styles.infoTitle}>VYNIX Shopping</Text>
            <Text style={styles.infoSubtitle}>
              Product information from the creator&apos;s tagged listing.
            </Text>
          </View>
        </View>
        <View style={styles.sellerSection}>
  <Text style={styles.sellerSectionTitle}>SELLER INFORMATION</Text>

  <View style={styles.sellerRow}>
    <View style={styles.sellerAvatar}>
      <Ionicons name="storefront-outline" size={23} color="#EC4899" />
    </View>

    <View style={styles.sellerInfo}>
      <Text style={styles.sellerName}>
        {sellerName || 'VYNIX Seller'}
      </Text>
      <Text style={styles.sellerSubtitle}>Seller on VYNIX</Text>
    </View>
  </View>

  <TouchableOpacity
    style={styles.chatSellerButton}
    activeOpacity={0.85}
    onPress={() =>
      router.push({
        pathname: '/chat',
        params: {
          sellerName: sellerName || 'VYNIX Seller',
          sellerId: sellerId || '',
          productName: name || 'Product',
          productPrice: price || '0',
        },
      })
    }
  >
    <Ionicons name="chatbubble-outline" size={19} color="#EC4899" />
    <Text style={styles.chatSellerButtonText}>Chat with Seller</Text>
  </TouchableOpacity>
</View>
<TouchableOpacity
  style={styles.addToCartButton}
  onPress={handleAddToCart}
  activeOpacity={0.85}
>
  <Ionicons name="cart-outline" size={20} color="#FFFFFF" />
  <Text style={styles.addToCartButtonText}>Add to Cart</Text>
</TouchableOpacity>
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
    borderBottomWidth: 0.7,
    borderBottomColor: '#EEEEEE',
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
    fontSize: 17,
    fontWeight: '700',
  },
  headerSpacer: {
    width: 42,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 35,
  },
  productImage: {
    height: 260,
    backgroundColor: '#FFF4F8',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  productImageContent: {
  width: '100%',
  height: '100%',
  borderRadius: 16,
},
  productInfo: {
    marginTop: 24,
  },
  productLabel: {
    color: '#EC4899',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  productName: {
    color: '#111111',
    fontSize: 23,
    fontWeight: '800',
    marginTop: 9,
  },
  productPrice: {
    color: '#EC4899',
    fontSize: 21,
    fontWeight: '800',
    marginTop: 10,
  },
  divider: {
    height: 1,
    backgroundColor: '#EEEEEE',
    marginVertical: 23,
  },
  descriptionSection: {
    marginBottom: 25,
  },
  sectionTitle: {
    color: '#111111',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 10,
  },
  description: {
    color: '#666666',
    fontSize: 14,
    lineHeight: 23,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF7FA',
    padding: 16,
    borderRadius: 12,
    gap: 12,
  },
  infoTextContainer: {
    flex: 1,
  },
  infoTitle: {
    color: '#111111',
    fontSize: 14,
    fontWeight: '700',
  },
  infoSubtitle: {
    color: '#777777',
    fontSize: 12,
    marginTop: 4,
    lineHeight: 18,
  },sellerSection: {
  marginTop: 28,
  marginBottom: 15,
},
sellerSectionTitle: {
  color: '#777777',
  fontSize: 11,
  fontWeight: '700',
  letterSpacing: 0.8,
  marginBottom: 15,
},
sellerRow: {
  flexDirection: 'row',
  alignItems: 'center',
},
sellerAvatar: {
  width: 46,
  height: 46,
  borderRadius: 23,
  backgroundColor: '#FFF1F7',
  alignItems: 'center',
  justifyContent: 'center',
},
sellerInfo: {
  marginLeft: 12,
  flex: 1,
},
sellerName: {
  color: '#111111',
  fontSize: 14,
  fontWeight: '700',
},
sellerSubtitle: {
  color: '#888888',
  fontSize: 12,
  marginTop: 4,
},
chatSellerButton: {
  height: 48,
  borderWidth: 1,
  borderColor: '#EC4899',
  borderRadius: 10,
  marginTop: 18,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 9,
},
chatSellerButtonText: {
  color: '#EC4899',
  fontSize: 14,
  fontWeight: '700',
},
addToCartButton: {
  height: 52,
  backgroundColor: '#EC4899',
  borderRadius: 12,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 10,
  marginTop: 18,
  marginBottom: 15,
},
addToCartButtonText: {
  color: '#FFFFFF',
  fontSize: 15,
  fontWeight: '700',
},
});