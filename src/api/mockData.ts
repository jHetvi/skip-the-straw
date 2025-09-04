import { ImageSourcePropType } from 'react-native';
import { Order } from '../shared/types/types';

export interface MockBeverage {
    id: string;
    name: string;
    description: string;
    ingredients: string[];
    nutritionalInfo: {
        calories: number;
        sugar: string;
        carbs: string;
    };
    available: boolean;
    imageUrl: ImageSourcePropType;
    popular: boolean;
    ecoFriendly: boolean;
    category: string;
    sizes: {
        name: string;
        price: number;
    }[];
    createdAt: string;
    updatedAt: string;
    __v: number;
}

export const mockBeverages: MockBeverage[] = [
    {
        "id": "68b5f24b41d9204b30eeb488",
        "name": "Classic Lemonade",
        "description": "Fresh lemons, water, and sugar.",
        "imageUrl": require('../../assets/classic-lemonade.png'),
        "category": "regular",
        "popular": true,
        "sizes": [
            {
                "name": "small",
                "price": 2.99
            },
            {
                "name": "medium",
                "price": 3.99
            },
            {
                "name": "large",
                "price": 4.99
            }
        ],
        "ingredients": [
            "Lemons",
            "Sugar",
            "Water"
        ],
        "nutritionalInfo": {
            "calories": 120,
            "sugar": "28g",
            "carbs": "30g"
        },
        "available": true,
        "createdAt": "2025-09-01T19:21:47.398Z",
        "updatedAt": "2025-09-02T23:23:06.462Z",
        "__v": 0,
        "ecoFriendly": true
    },
    {
        "id": "68b5f35d41d9204b30eeb48b",
        "name": "Strawberry Mint Cooler",
        "description": "Refreshing blend of strawberries, mint, and sparkling water.",
        "imageUrl": require('../../assets/strawberry-mint-cooler.png'),
        "category": "regular",
        "popular": true,
        "sizes": [
            {
                "name": "small",
                "price": 3.49
            },
            {
                "name": "medium",
                "price": 4.49
            },
            {
                "name": "large",
                "price": 5.49
            }
        ],
        "ingredients": [
            "Strawberries",
            "Mint",
            "Sparkling Water",
            "Sugar"
        ],
        "nutritionalInfo": {
            "calories": 90,
            "sugar": "20g",
            "carbs": "22g"
        },
        "available": false,
        "createdAt": "2025-09-01T19:26:21.997Z",
        "updatedAt": "2025-09-02T23:24:06.032Z",
        "__v": 0,
        "ecoFriendly": false
    },
    {
        "id": "68b5f35d41d9204b30eeb48e",
        "name": "Cold Brew Coffee",
        "description": "Slow-steeped cold brew coffee served over ice.",
        "imageUrl": require('../../assets/cold-brew-coffee.png'),
        "category": "coffee",
        "popular": true,
        "sizes": [
            {
                "name": "small",
                "price": 3.99
            },
            {
                "name": "medium",
                "price": 4.99
            },
            {
                "name": "large",
                "price": 5.99
            }
        ],
        "ingredients": [
            "Coffee Beans",
            "Water",
            "Ice"
        ],
        "nutritionalInfo": {
            "calories": 5,
            "sugar": "0g",
            "carbs": "0g"
        },
        "available": true,
        "createdAt": "2025-09-01T19:26:21.997Z",
        "updatedAt": "2025-09-02T23:24:28.974Z",
        "__v": 0,
        "ecoFriendly": false
    },
    {
        "id": "68b5f35d41d9204b30eeb48f",
        "name": "Peach Iced Tea",
        "description": "Sweet peach-flavored iced tea.",
        "imageUrl": require('../../assets/peach-iced-tea.png'),
        "category": "tea",
        "popular": false,
        "sizes": [
            {
                "name": "small",
                "price": 2.99
            },
            {
                "name": "medium",
                "price": 3.99
            },
            {
                "name": "large",
                "price": 4.99
            }
        ],
        "ingredients": [
            "Black Tea",
            "Peach Syrup",
            "Ice",
            "Sugar"
        ],
        "nutritionalInfo": {
            "calories": 110,
            "sugar": "26g",
            "carbs": "28g"
        },
        "available": true,
        "createdAt": "2025-09-01T19:26:21.997Z",
        "updatedAt": "2025-09-02T23:24:49.567Z",
        "__v": 0,
        "ecoFriendly": false
    },
];

export const mockOrders: Order[] = [];
export const orderIdCounter = 1000;
