import { ImageSourcePropType } from "react-native";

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
    quantity: number;
}


export interface Cart {
    items: CartItem[];
    totalAmount: number;
}

export interface Order {
    id: string;
    items: CartItem[];
    totalAmount: number;
    date: string;
    customerId?: string;
    customerName: string;
    contactInfo: {
        email?: string;
        phoneNumber?: string;
        countryCode?: string;
    };
}

export interface OrderData {
    customerName: string;
    contactInfo: {
        email?: string;
        phoneNumber: string;
        countryCode: string;
    };
    items: CartItem[];
    totalAmount: number;
}

export interface OrderConfirmation {
    orderId: string;
    orderNumber: string;
    customerName: string;
    contactInfo: {
        email?: string;
        phoneNumber?: string;
        countryCode?: string;
    };
    beverages: Array<{
        beverageId: string;
        beverageName: string;
        size: string;
        oz: number;
        quantity: number;
    }>;
    total: number;
    timestamp: string;
}

export interface AppTheme {
    colors: {
        primary: string;
        secondary: string;
        background: string;
        card: string;
        text: string;
        border: string;
        notification: string;
        error: string;
        success: string;
        warning: string;
        info: string;
    };
    spacing: {
        xs: number;
        s: number;
        m: number;
        l: number;
        xl: number;
        xxl: number;
    };
    typography: {
        fontFamily: {
            regular: string;
            medium: string;
            bold: string;
        };
        fontSize: {
            xs: number;
            s: number;
            m: number;
            l: number;
            xl: number;
            xxl: number;
        };
    };
    borderRadius: {
        s: number;
        m: number;
        l: number;
    };
}
