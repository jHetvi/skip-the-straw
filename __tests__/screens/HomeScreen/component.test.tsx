import React from 'react';
import { render } from '@testing-library/react-native';
import { HomeScreen } from '../../../src/screens/HomeScreen/component';
import { HomeScreenNavigationProp } from '../../../src/screens/HomeScreen/types';

jest.mock('../../../src/screens/HomeScreen/hook', () => ({
    useHomeScreen: () => ({
        beverages: [
            { id: '1', name: 'Classic Lemonade', price: 3.99, category: 'Lemonade', available: true, popular: true, ecoFriendly: true },
            { id: '2', name: 'Strawberry Mint Cooler', price: 4.99, category: 'Specialty', available: true, popular: false, ecoFriendly: true },
        ],
        filteredBeverages: [
            { id: '1', name: 'Classic Lemonade', price: 3.99, category: 'Lemonade', available: true, popular: true, ecoFriendly: true },
        ],
        filters: {
            category: [],
            available: null,
            popular: null,
            ecoFriendly: null,
        },
        loading: false,
        error: null,
        loadBeverages: jest.fn(),
        isGridView: true,
        toggleViewMode: jest.fn(),
        handleSelectBeverage: jest.fn(),
        handleCartPress: jest.fn(),
        handleFilterChange: jest.fn(),
        searchQuery: '',
        setSearchQuery: jest.fn(),
    }),
}));

jest.mock('../../../src/screens/HomeScreen/components', () => ({
    BeverageList: jest.fn(() => null),
    SearchBar: jest.fn(() => null),
    FilterBadgeList: jest.fn(() => null),
}));

jest.mock('../../../src/shared/components', () => ({
    Header: jest.fn(({ title, children }) => <div data-testid="header-mock">{title}{children}</div>),
    SafeArea: jest.fn(({ children }) => <div data-testid="safe-area-mock">{children}</div>),
}));

describe('HomeScreen Component', () => {
    const mockNavigation = {
        navigate: jest.fn(),
        goBack: jest.fn(),
    } as unknown as HomeScreenNavigationProp;

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('renders correctly', () => {
        const { getByTestId } = render(<HomeScreen navigation={mockNavigation} />);
        expect(getByTestId('safe-area-mock')).toBeTruthy();
        expect(getByTestId('header-mock')).toBeTruthy();
    });

    it('passes the correct beverages to BeverageList when no filters are active', () => {
        render(<HomeScreen navigation={mockNavigation} />);

        const mockComponents = jest.requireMock('../../../src/screens/HomeScreen/components');
        expect(mockComponents.BeverageList).toHaveBeenCalledWith(
            expect.objectContaining({
                beverages: [
                    { id: '1', name: 'Classic Lemonade', price: 3.99, category: 'Lemonade', available: true, popular: true, ecoFriendly: true },
                    { id: '2', name: 'Strawberry Mint Cooler', price: 4.99, category: 'Specialty', available: true, popular: false, ecoFriendly: true },
                ],
            }),
            expect.anything()
        );
    });
});
