import { StackNavigationProp } from '@react-navigation/stack';
import { ImageSourcePropType } from 'react-native';
import { OrderConfirmation } from 'shared/types/types';

export type RootStackParamList = {
  Home: undefined;
  Checkout: undefined;
  OrderConfirmation: { order: OrderConfirmation };
};

export type CartScreenNavigationProp = StackNavigationProp<RootStackParamList>;

export interface CartScreenProps {
  navigation: CartScreenNavigationProp;
}

export interface CartItem {
  beverage: Beverage;
  quantity: number;
  sizeName: string;
}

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
}

export interface Order {
  id: string;
  items: CartItem[];
  totalAmount: number;
  date: string;
  customerId?: string;
}
