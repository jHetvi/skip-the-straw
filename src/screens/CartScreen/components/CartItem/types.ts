import { ImageSourcePropType, StyleProp, ViewStyle } from 'react-native';

export interface CartItemProps {
    item: {
        id: string;
        name: string;
        price: number;
        quantity: number;
        sizeName?: string;
        imageUrl?: ImageSourcePropType;
    };
    onUpdateQuantity: (id: string, quantity: number) => void;
    onRemove: (id: string) => void;
    style?: StyleProp<ViewStyle>;
}
