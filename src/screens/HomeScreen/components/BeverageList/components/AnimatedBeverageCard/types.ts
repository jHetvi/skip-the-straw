import { ImageSourcePropType, StyleProp, ViewStyle } from 'react-native';

export interface AnimatedBeverageCardProps {
    beverage: Beverage;
    onSelect: (beverage: Beverage) => void;
    isGridItem?: boolean;
    style?: StyleProp<ViewStyle>;
    testID?: string;
    delay?: number;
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
    quantity: number;
    sizes: Array<{
        name: string;
        price: number;
    }>;
}
