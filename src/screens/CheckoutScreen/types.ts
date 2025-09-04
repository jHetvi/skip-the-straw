import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../navigation/types';
import { ImageSourcePropType } from 'react-native';

export type CheckoutScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Checkout'>;

export interface CheckoutScreenProps {
    navigation: CheckoutScreenNavigationProp;
}

export interface ContactInfo {
    phoneNumber: string;
    email?: string;
    countryCode: string;
}

export interface CheckoutFormData {
    customerName: string;
    contactInfo: ContactInfo;
}

export interface CartItem {
    id: string;
    beverageId: string;
    name: string;
    sizeName: string;
    price: number;
    quantity: number;
    beverage: {
        id: string;
        name: string;
        price: number;
        image: ImageSourcePropType;
        description: string;
        ingredients: string[] | [''];
        nutritionalInfo: {
            calories: number | 0;
            sugar: string | '';
            carbs: string | '';
        };
        available: boolean | false;
        popular: boolean | false;
        ecoFriendly: boolean | false;
        category: string | '';
        quantity: number | 0;
        [key: string]: string | number | boolean | undefined | string[] | object | ImageSourcePropType | unknown;
    };
}

export interface RootState {
    cart: {
        items: CartItem[];
        total: number;
        itemCount?: number;
    };
}