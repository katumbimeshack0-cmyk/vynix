import AsyncStorage from '@react-native-async-storage/async-storage';

const CART_STORAGE_KEY = '@vynix_shopping_cart';

export type CartItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  details?: string;
  image?: string;
  sellerName?: string;
  sellerId?: string;
};

export async function getCartItems(): Promise<CartItem[]> {
  try {
    const storedCart = await AsyncStorage.getItem(CART_STORAGE_KEY);

    if (!storedCart) {
      return [];
    }

    const parsedCart = JSON.parse(storedCart);

    return Array.isArray(parsedCart) ? parsedCart : [];
  } catch (error) {
    console.error('Unable to load VYNIX cart:', error);
    return [];
  }
}

export async function addCartItem(item: CartItem): Promise<void> {
  const cart = await getCartItems();

  const existingIndex = cart.findIndex(
    (cartItem) => cartItem.id === item.id
  );

  if (existingIndex >= 0) {
    cart[existingIndex] = {
      ...cart[existingIndex],
      quantity: cart[existingIndex].quantity + item.quantity,
    };
  } else {
    cart.push(item);
  }

  await AsyncStorage.setItem(
    CART_STORAGE_KEY,
    JSON.stringify(cart)
  );
}

export async function removeCartItem(id: string): Promise<void> {
  const cart = await getCartItems();

  const updatedCart = cart.filter((item) => item.id !== id);

  await AsyncStorage.setItem(
    CART_STORAGE_KEY,
    JSON.stringify(updatedCart)
  );
}

export async function clearCart(): Promise<void> {
  await AsyncStorage.removeItem(CART_STORAGE_KEY);
}