import { ImageSourcePropType, StyleProp, ViewStyle } from 'react-native';

export interface BeverageListProps {
    onSelectBeverage: (beverage: Beverage) => void;
    isGridView?: boolean;
    loading?: boolean;
    beverages: Beverage[];
    error?: string | null;
    onRefresh?: () => void;
    style?: StyleProp<ViewStyle>;
    testID?: string;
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
