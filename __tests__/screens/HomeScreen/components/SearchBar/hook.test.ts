import { act, renderHook } from '@testing-library/react-native';
import { useSearchBar } from '../../../../../src/screens/HomeScreen/components/SearchBar/hook';
import { Animated } from 'react-native';

jest.mock('react-native/Libraries/Animated/Animated', () => {
    const ActualAnimated = jest.requireActual('react-native/Libraries/Animated/Animated');
    return {
        ...ActualAnimated,
        timing: jest.fn(() => ({
            start: jest.fn(callback => callback && callback()),
        })),
        Value: jest.fn(() => ({
            interpolate: jest.fn(() => ({})),
            setValue: jest.fn(),
        })),
    };
});

describe('useSearchBar Hook', () => {
    const mockProps = {
        beverages: [
            {
                "id": "68b5f24b41d9204b30eeb488",
                "name": "Classic Lemonade",
                "price": 2.99,
                "description": "Fresh lemons, water, and sugar.",
                "image": require('../../assets/classic-lemonade.png'),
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
                "quantity": 1,
                "ecoFriendly": true
            },
            {
                "id": "68b5f35d41d9204b30eeb48b",
                "name": "Strawberry Mint Cooler",
                "price": 3.49,
                "description": "Refreshing blend of strawberries, mint, and sparkling water.",
                "image": require('../../assets/strawberry-mint-cooler.png'),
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
                "quantity": 0,
                "ecoFriendly": false
            },
        ],
        onBeverageSelect: jest.fn(),
    };

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('initializes with correct default values', () => {
        const { result } = renderHook(() => useSearchBar(mockProps.beverages, mockProps.onBeverageSelect));

        expect(result.current.searchQuery).toBe('');
        expect(result.current.isExpanded).toBe(false);
        expect(Array.isArray(result.current.suggestions)).toBe(true);
        expect(result.current.suggestions.length).toBe(0);
    });

    it('expands search input on focus', () => {
        const { result } = renderHook(() => useSearchBar(mockProps.beverages, mockProps.onBeverageSelect));

        act(() => {
            result.current.handleSearchToggle();
        });

        expect(result.current.isExpanded).toBe(true);
        expect(Animated.timing).toHaveBeenCalled();
    });

    it('collapses search input on blur', () => {
        const { result } = renderHook(() => useSearchBar(mockProps.beverages, mockProps.onBeverageSelect));

        act(() => {
            result.current.handleSearchToggle();
        });

        act(() => {
            result.current.handleCloseSearch();
        });

        expect(result.current.isExpanded).toBe(false);
        expect(Animated.timing).toHaveBeenCalled();
    });

    it('updates searchQuery and filters suggestions', () => {
        const { result } = renderHook(() => useSearchBar(mockProps.beverages, mockProps.onBeverageSelect));

        act(() => {
            result.current.handleSearchChange('lemon');
        });

        expect(result.current.searchQuery).toBe('lemon');
        expect(result.current.suggestions.length).toBeGreaterThan(0);
        expect(result.current.suggestions[0]).toBeDefined();
    });

    it('calls onBeverageSelect when selecting a suggestion', () => {
        const { result } = renderHook(() => useSearchBar(mockProps.beverages, mockProps.onBeverageSelect));

        act(() => {
            result.current.handleSearchChange('lemon');
        });

        act(() => {
            result.current.handleSuggestionSelect(mockProps.beverages[0]);
        });

        expect(mockProps.onBeverageSelect).toHaveBeenCalledWith(mockProps.beverages[0]);
        expect(result.current.searchQuery).toBe('');
    });
});
