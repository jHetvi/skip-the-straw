import { StyleProp, ViewStyle } from 'react-native';

export interface CartItem {
    id: string;
    name: string;
    price: number;
    quantity: number;
}

export interface RootState {
    cart: {
        items: CartItem[];
    };
}

export interface OrderSummaryProps {
    style?: StyleProp<ViewStyle>;
}
