import { StyleProp, ViewStyle } from 'react-native';

export interface RootState {
    cart: {
        items: CartItem[];
        total: number;
    };
}

export interface CartItem {
    id: string;
    beverageId: string;
    name: string;
    sizeName: string;
    price: number;
    quantity: number;
}


export interface HeaderProps {
    title?: string;
    showCartButton?: boolean;
    onCartPress?: () => void;
    LeftComponent?: React.ComponentType;
    RightComponent?: React.ComponentType;
    style?: StyleProp<ViewStyle>;
}
