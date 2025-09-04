import React from 'react';
import { render } from '@testing-library/react-native';
import FilterBadgeList from '../../../../../src/screens/HomeScreen/components/FilterBadgeList/component';

jest.mock('../../../../../src/screens/HomeScreen/components/FilterBadgeList/hook', () => ({
    useFilterBadgeList: () => ({
        categories: ['Lemonade', 'Specialty', 'Coffee'],
        handleCategoryFilter: jest.fn(),
        handleBooleanFilter: jest.fn(),
        handleRemoveCategoryFilter: jest.fn(),
        handleRemoveBooleanFilter: jest.fn(),
        getFilterCount: jest.fn().mockReturnValue(5),
        isCategoryActive: jest.fn().mockImplementation(category => 
            category === 'Lemonade' ? true : false
        ),
        isBooleanFilterActive: jest.fn().mockImplementation(filterType => 
            filterType === 'popular' ? true : false
        ),
    }),
}));

jest.mock('../../../../../src/screens/HomeScreen/components/FilterBadgeList/components', () => ({
    FilterBadge: jest.fn(({ label, isSelected, onPress }) => (
        <div
            data-testid={`filter-badge-${label}`}
            data-selected={isSelected}
            onClick={onPress}
        >
            {label}
        </div>
    )),
}));

describe('FilterBadgeList Component', () => {
    const mockFilters = {
        category: [],
        available: null,
        popular: null,
        ecoFriendly: null,
    };

    const mockProps = {
        activeFilters: mockFilters,
        onFilterChange: jest.fn(),
    };

    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('renders correctly', () => {
        const { getByTestId } = render(<FilterBadgeList beverages={[]} {...mockProps} />);
        expect(getByTestId('category-badge_Lemonade')).toBeTruthy();
        expect(getByTestId('category-badge_Specialty')).toBeTruthy();
        expect(getByTestId('category-badge_Coffee')).toBeTruthy();
    });

    it('renders availability filter badge', () => {
        const { getByTestId } = render(<FilterBadgeList beverages={[]} {...mockProps} />);
        expect(getByTestId('available-badge')).toBeTruthy();
    });

    it('renders popular filter badge', () => {
        const { getByTestId } = render(<FilterBadgeList beverages={[]} {...mockProps} />);
        expect(getByTestId('popular-badge')).toBeTruthy();
    });

    it('renders eco-friendly filter badge', () => {
        const { getByTestId } = render(<FilterBadgeList beverages={[]} {...mockProps} />);
        expect(getByTestId('eco-friendly-badge')).toBeTruthy();
    });

    it('shows proper selected state for filter badges', () => {
        const activeFilters = {
            ...mockFilters,
            category: ['Lemonade'],
            popular: true,
        };

        const { getByTestId } = render(
            <FilterBadgeList
                activeFilters={activeFilters}
                onFilterChange={mockProps.onFilterChange} beverages={[]} />
        );

        // Using the actual test IDs from the component
        expect(getByTestId('category-badge_Lemonade').props.accessibilityState.selected).toBe(true);
        expect(getByTestId('popular-badge').props.accessibilityState.selected).toBe(true);
        expect(getByTestId('available-badge').props.accessibilityState.selected).toBe(false);
        expect(getByTestId('eco-friendly-badge').props.accessibilityState.selected).toBe(false);
    });
});
