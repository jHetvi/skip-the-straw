import { ImageSourcePropType } from 'react-native';

export interface Beverage {
  id: string;
  name: string;
  price: number;
  image: ImageSourcePropType;
  description: string;
  ingredients: string[];
  nutritionalInfo: {
    calories: number;
    sugar: string;
    carbs: string;
  };
  available: boolean;
  popular: boolean;
  ecoFriendly: boolean;
  category: string;
  sizes: BeverageSize[];
}

export interface BeverageSize {
  name: string;
  price: number;
}

export interface CartItem {
  beverage: Beverage;
  quantity: number;
  sizeName: string;
}

export interface CartState {
  items: CartItem[];
  total: number;
}

export const CART_ACTION_TYPES = {
  ADD_TO_CART: 'cart/addToCart',
  UPDATE_CART_ITEM: 'cart/updateCartItem',
  REMOVE_FROM_CART: 'cart/removeFromCart',
  CLEAR_CART: 'cart/clearCart',
};
