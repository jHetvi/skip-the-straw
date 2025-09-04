import { renderHook, act, waitFor } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useHomeScreen, useLayoutPreference } from '../../../src/screens/HomeScreen/hook';
import { HomeScreenNavigationProp } from '../../../src/screens/HomeScreen/types';
import { fetchBeverages } from '../../../src/api';

jest.mock('@react-native-async-storage/async-storage', () => ({
    getItem: jest.fn(),
    setItem: jest.fn(),
}));

jest.mock('../../../src/api', () => ({
    fetchBeverages: jest.fn(),
    fetchBeverageById: jest.fn(),
    clearBeverageCache: jest.fn(),
}));

describe('useLayoutPreference Hook', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('loads saved preference from AsyncStorage', async () => {
        (AsyncStorage.getItem as jest.Mock).mockResolvedValue(JSON.stringify(true));

        const { result } = renderHook(() => useLayoutPreference(false));

        expect(result.current.isGridView).toBe(false);
        expect(result.current.isLoading).toBe(true);

        await waitFor(() => {
            expect(result.current.isLoading).toBe(false);
        });

        expect(AsyncStorage.getItem).toHaveBeenCalledWith('@LemonadeApp:layoutPreference');
        expect(result.current.isGridView).toBe(true);
        expect(result.current.isLoading).toBe(false);
    });

    it('saves preference to AsyncStorage when toggled', async () => {
        const { result } = renderHook(() => useLayoutPreference(false));

        act(() => {
            result.current.toggleViewMode();
        });

        expect(AsyncStorage.setItem).toHaveBeenCalledWith(
            '@LemonadeApp:layoutPreference',
            JSON.stringify(true)
        );
        expect(result.current.isGridView).toBe(true);
    });
});

describe('useHomeScreen Hook', () => {
    const mockNavigation = {
        navigate: jest.fn(),
    } as unknown as HomeScreenNavigationProp;

    const mockBeverages = [
        {
            id: '1',
            name: 'Classic Lemonade',
            price: 3.99,
            category: 'Lemonade',
            available: true,
            popular: true,
            ecoFriendly: true,
            image: require('../../../assets/classic-lemonade.png'),
            description: 'Refreshing classic lemonade',
            ingredients: ['Lemons', 'Sugar', 'Water'],
            nutritionalInfo: {
                calories: 120,
                sugar: '24g',
                carbs: '30g'
            },
            quantity: 0,
            sizes: [
                { name: 'Small', price: 3.49 },
                { name: 'Medium', price: 3.99 },
                { name: 'Large', price: 4.49 }
            ]
        },
        {
            id: '2',
            name: 'Strawberry Mint Cooler',
            price: 4.99,
            category: 'Specialty',
            available: true,
            popular: false,
            ecoFriendly: true,
            image: require('../../../assets/strawberry-mint-cooler.png'),
            description: 'Refreshing strawberry lemonade with hint of mint',
            ingredients: ['Strawberries', 'Lemons', 'Mint', 'Sugar', 'Water'],
            nutritionalInfo: {
                calories: 140,
                sugar: '28g',
                carbs: '32g'
            },
            quantity: 0,
            sizes: [
                { name: 'Small', price: 4.49 },
                { name: 'Medium', price: 4.99 },
                { name: 'Large', price: 5.49 }
            ]
        },
    ];

    beforeEach(() => {
        jest.clearAllMocks();
        (fetchBeverages as jest.Mock).mockResolvedValue(mockBeverages);
    });

    it('loads beverages on mount', async () => {
        const { result } = renderHook(() => useHomeScreen(mockNavigation));

        expect(result.current.loading).toBe(true);
        expect(result.current.beverages).toEqual([]);

        await waitFor(() => {
            expect(result.current.loading).toBe(false);
        });

        expect(fetchBeverages).toHaveBeenCalled();
        expect(result.current.loading).toBe(false);
        expect(result.current.beverages).toEqual(mockBeverages);
    });

    it('handles beverage selection', async () => {
        const { result } = renderHook(() => useHomeScreen(mockNavigation));

        await waitFor(() => {
            expect(result.current.loading).toBe(false);
        });

        act(() => {
            result.current.handleSelectBeverage(mockBeverages[0]);
        });

        expect(mockNavigation.navigate).toHaveBeenCalledWith('BeverageDetail', { beverage: mockBeverages[0] });
    });

    it('filters beverages correctly', async () => {
        const { result } = renderHook(() => useHomeScreen(mockNavigation));

        await waitFor(() => {
            expect(result.current.loading).toBe(false);
        });

        act(() => {
            result.current.handleFilterChange({
                category: [],
                available: null,
                popular: null,
                ecoFriendly: true
            });
        });

        expect(result.current.filters.ecoFriendly).toBe(true);
        expect(result.current.filteredBeverages.length).toBe(2);
        expect(result.current.filteredBeverages[0].id).toBe('1');
        expect(result.current.filteredBeverages[1].id).toBe('2');

        act(() => {
            result.current.handleFilterChange({
                category: [],
                available: null,
                popular: true,
                ecoFriendly: true
            });
        });

        expect(result.current.filters.popular).toBe(true);
        expect(result.current.filteredBeverages.length).toBe(1);
        expect(result.current.filteredBeverages[0].id).toBe('1');
    });
});
