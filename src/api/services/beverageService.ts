import { Platform, ImageSourcePropType } from 'react-native';
import { mockBeverages, MockBeverage } from '../mockData';
import { delay, API_CONFIG, ENDPOINTS } from '../config';
import {
    ApiBackendBeverage,
    ApiBeverageResponse,
    ApiBeverageByIdResponse,
    ExtendedBeverage
} from '../models/beverageModels';

let beverageCache: ExtendedBeverage[] | null = null;
let cacheTimestamp: number = 0;
const CACHE_DURATION = 5 * 60 * 1000;

const isCacheValid = (): boolean => {
    return beverageCache !== null && (Date.now() - cacheTimestamp) < CACHE_DURATION;
};

export const clearBeverageCache = (): void => {
    beverageCache = null;
    cacheTimestamp = 0;
};

const getImageUrl = (url: string): ImageSourcePropType => {
    if (url.startsWith('http')) {
        if (Platform.OS === 'android') {
            url = url.replace('localhost', '10.0.2.2');
        }
        return { uri: `${url}?t=${Date.now()}` };
    }
    return url as unknown as ImageSourcePropType;
};

const mapMockToBeverage = (mockBeverage: MockBeverage): ExtendedBeverage => {
    const mediumSize = mockBeverage.sizes.find(size => size.name === 'Medium') || mockBeverage.sizes[0];

    const mappedSizes = mockBeverage.sizes.map(size => ({
        name: size.name,
        price: size.price,
    }));

    return {
        id: mockBeverage.id.toString(),
        name: mockBeverage.name,
        description: mockBeverage.description,
        image: mockBeverage.imageUrl,
        price: mediumSize.price,
        available: mockBeverage.available,
        popular: mockBeverage.popular,
        ecoFriendly: mockBeverage.ecoFriendly,
        category: mockBeverage.category,
        ingredients: mockBeverage.ingredients,
        nutritionalInfo: mockBeverage.nutritionalInfo,
        sizes: mappedSizes,
        quantity: 0
    };
};

const mapApiToBeverage = (apiBeverage: ApiBackendBeverage): ExtendedBeverage => {
    const sizes = apiBeverage.sizes.map(size => ({
        name: size.name.charAt(0).toUpperCase() + size.name.slice(1), // Capitalize name
        price: size.price,
    }));

    const mediumSize = sizes.find(size => size.name === 'Medium') || sizes[0];

    return {
        id: apiBeverage._id,
        name: apiBeverage.name,
        description: apiBeverage.description,
        image: getImageUrl(apiBeverage.imageUrl),
        price: mediumSize.price,
        available: apiBeverage.available,
        popular: apiBeverage.popular,
        ecoFriendly: apiBeverage.ecoFriendly,
        category: apiBeverage.category,
        ingredients: apiBeverage.ingredients,
        nutritionalInfo: apiBeverage.nutritionalInfo,
        sizes: sizes,
        quantity: 0
    };
};

export const fetchBeverages = async (): Promise<ExtendedBeverage[]> => {
    if (isCacheValid()) {
        return beverageCache!;
    }

    try {
        if (API_CONFIG.useMock) {
            await delay(API_CONFIG.mockDelay);
            const result = mockBeverages.map(mapMockToBeverage);

            beverageCache = result;
            cacheTimestamp = Date.now();

            return result;
        } else {
            try {
                const controller = new AbortController();
                const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.timeout);

                const response = await fetch(`${API_CONFIG.baseURL}${ENDPOINTS.beverages}`, {
                    signal: controller.signal,
                    headers: {
                        'Cache-Control': 'max-age=300',
                    },
                });

                clearTimeout(timeoutId);

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const data: ApiBeverageResponse = await response.json();
                const result = data.data.beverages.map((beverage: ApiBackendBeverage) => mapApiToBeverage(beverage));

                beverageCache = result;
                cacheTimestamp = Date.now();

                return result;
            } catch (apiError) {
                if (API_CONFIG.fallbackToMockOnError) {
                    const result = mockBeverages.map(mapMockToBeverage);

                    beverageCache = result;
                    cacheTimestamp = Date.now();

                    return result;
                }
                throw apiError;
            }
        }
    } catch (error) {
        const result = mockBeverages.map(mapMockToBeverage);

        beverageCache = result;
        cacheTimestamp = Date.now();

        return result;
    }
};

export const fetchBeverageById = async (id: number | string): Promise<ExtendedBeverage> => {
    try {
        if (API_CONFIG.useMock) {
            await delay(API_CONFIG.mockDelay);
            const idString = id.toString();
            const mockBeverage = mockBeverages.find(b => b.id.toString() === idString);

            if (mockBeverage) {
                return mapMockToBeverage(mockBeverage);
            } else {
                throw new Error('Beverage not found');
            }
        } else {
            try {
                const controller = new AbortController();
                const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.timeout);

                const response = await fetch(`${API_CONFIG.baseURL}${ENDPOINTS.beverages}/${id}`, {
                    signal: controller.signal
                });

                clearTimeout(timeoutId);

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const data: ApiBeverageByIdResponse = await response.json();
                return mapApiToBeverage(data.data.beverage);
            } catch (apiError) {
                if (API_CONFIG.fallbackToMockOnError) {
                    const idString = id.toString();
                    const mockBeverage = mockBeverages.find(b => b.id.toString() === idString);

                    if (mockBeverage) {
                        return mapMockToBeverage(mockBeverage);
                    } else {
                        throw new Error('Beverage not found');
                    }
                }
                throw apiError;
            }
        }
    } catch (error) {

        const idString = id.toString();
        const mockBeverage = mockBeverages.find(b => b.id.toString() === idString);

        if (mockBeverage) {
            return mapMockToBeverage(mockBeverage);
        } else {
            throw new Error('Beverage not found');
        }
    }
};
