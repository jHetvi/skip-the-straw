import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/types';

export interface Order {
    orderId: string;
    timestamp: number;
    items?: OrderItem[];
    total?: number;
}

export interface OrderItem {
    id: string;
    name: string;
    price: number;
    quantity: number;
}

export type OrderConfirmationScreenNavigationProp = StackNavigationProp<
    RootStackParamList,
    'OrderConfirmation'
>;

export type OrderConfirmationScreenRouteProp = RouteProp<
    RootStackParamList,
    'OrderConfirmation'
>;

export interface OrderConfirmationScreenProps {
    navigation: OrderConfirmationScreenNavigationProp;
    route: OrderConfirmationScreenRouteProp;
}
