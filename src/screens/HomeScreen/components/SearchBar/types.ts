import { ExtendedBeverage } from '../../../../api';

export interface FilterType {
    category: string[];
    available: boolean | null;
    popular: boolean | null;
    ecoFriendly: boolean | null;
}

export interface SearchBarProps {
    beverages: ExtendedBeverage[];
    onBeverageSelect: (beverage: ExtendedBeverage) => void;
    onFilterChange: (filters: FilterType) => void;
    activeFilters: FilterType;
    isGridView: boolean;
    onToggleView: () => void;
    testID?: string;
}

export interface FilterBadgeListProps {
    beverages: ExtendedBeverage[];
    onFilterChange: (filters: FilterType) => void;
    activeFilters: FilterType;
    testID?: string;
}

export interface FilterBadgeProps {
    label: string;
    isActive: boolean;
    onPress: () => void;
    onRemove?: () => void;
    type: 'category' | 'boolean' | 'price';
    count?: number;
    testID?: string;
}
