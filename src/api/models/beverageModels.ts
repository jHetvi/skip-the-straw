import { ImageSourcePropType } from 'react-native';

export interface ApiBackendBeverage {
    _id: string;
    name: string;
    price: number;
    description: string;
    imageUrl: string;
    category: string;
    popular: boolean;
    ecoFriendly: boolean;
    available: boolean;
    sizes: Array<{
        name: string;
        price: number;
    }>;
    ingredients: string[];
    nutritionalInfo: {
        calories: number;
        sugar: string;
        carbs: string;
    };
    createdAt?: string;
    updatedAt?: string;
    __v?: number;
}

export interface ApiBeverageResponse {
    success: boolean;
    data: {
        beverages: ApiBackendBeverage[];
        count: number;
        pagination?: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    message?: string;
}

export interface ApiBeverageByIdResponse {
    success: boolean;
    data: {
        beverage: ApiBackendBeverage;
    };
    message?: string;
}

export interface ExtendedBeverage {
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
