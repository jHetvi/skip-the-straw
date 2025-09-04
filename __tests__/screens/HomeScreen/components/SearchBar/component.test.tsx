import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import SearchBar from '../../../../../src/screens/HomeScreen/components/SearchBar/component';
import { TEST_IDS } from '../../../../../src/screens/HomeScreen/components/SearchBar/constants';

jest.mock('@expo/vector-icons', () => ({
    Ionicons: 'Ionicons',
}));

jest.mock('../../../../../src/screens/HomeScreen/components/SearchBar/hook', () => ({
    useSearchBar: () => ({
        searchQuery: '',
        setSearchQuery: jest.fn(),
        isExpanded: false,
        searchInputRef: { current: null },
        suggestions: [],
        animationValue: {
            interpolate: jest.fn().mockImplementation(_config => {
                return { width: '100%' };
            })
        },
        handleSearchToggle: jest.fn(),
        handleSearchChange: jest.fn(),
        handleSuggestionSelect: jest.fn(),
        handleClearSearch: jest.fn(),
        handleCloseSearch: jest.fn(),
    }),
}));

jest.mock('../../../../../src/screens/HomeScreen/components/FilterBadgeList', () => 'FilterBadgeList');

describe('SearchBar Component', () => {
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
        onFilterChange: jest.fn(),
        activeFilters: {
            category: [],
            available: null,
            popular: null,
            ecoFriendly: null,
        },
        isGridView: true,
        onToggleView: jest.fn(),
    };

    it('renders correctly', () => {
        const { getByTestId } = render(<SearchBar {...mockProps} />);
        expect(getByTestId(TEST_IDS.SEARCH_BAR)).toBeTruthy();
    });

    it('renders the search input when expanded', () => {
        // Update the mock to make isExpanded true
        jest.requireMock('../../../../../src/screens/HomeScreen/components/SearchBar/hook').useSearchBar.mockReturnValueOnce({
            searchQuery: '',
            isExpanded: true,
            searchInputRef: { current: null },
            suggestions: [],
            animationValue: {
                interpolate: jest.fn().mockImplementation(_config => {
                    return { width: '100%' };
                })
            },
            handleSearchToggle: jest.fn(),
            handleSearchChange: jest.fn(),
            handleSuggestionSelect: jest.fn(),
            handleClearSearch: jest.fn(),
            handleCloseSearch: jest.fn(),
        });

        const { getByTestId } = render(<SearchBar {...mockProps} />);
        expect(getByTestId(TEST_IDS.SEARCH_INPUT)).toBeTruthy();
    });

    it('renders the view toggle button', () => {
        const { getByTestId } = render(<SearchBar {...mockProps} />);
        const viewToggle = getByTestId(TEST_IDS.VIEW_TOGGLE);
        expect(viewToggle).toBeTruthy();

        fireEvent.press(viewToggle);
        expect(mockProps.onToggleView).toHaveBeenCalled();
    });
});
