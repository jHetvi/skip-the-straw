import { useCallback, useMemo } from 'react';
import { ExtendedBeverage } from '../../../../api';
import { FilterType } from '../SearchBar/types';

export const useFilterBadgeList = (
    beverages: ExtendedBeverage[],
    activeFilters: FilterType,
    onFilterChange: (filters: FilterType) => void
) => {
    const categories = useMemo(() => {
        const uniqueCategories = new Set(
            beverages
                .map(beverage => beverage.category)
                .filter(category => category && category.trim() !== '')
        );
        return Array.from(uniqueCategories).sort();
    }, [beverages]);

    const handleCategoryFilter = useCallback((category: string) => {
        const currentCategories = activeFilters.category || [];
        const isActive = currentCategories.includes(category);

        const newCategories = isActive
            ? currentCategories.filter(c => c !== category)
            : [...currentCategories, category];

        const newFilters = {
            ...activeFilters,
            category: newCategories,
        };

        onFilterChange(newFilters);
    }, [activeFilters, onFilterChange]); const handleBooleanFilter = useCallback((filterType: 'available' | 'popular' | 'ecoFriendly') => {
        const currentValue = activeFilters[filterType];
        const newValue = currentValue === true ? null : true;

        onFilterChange({
            ...activeFilters,
            [filterType]: newValue,
        });
    }, [activeFilters, onFilterChange]);

    const getFilterCount = useCallback((filterType: string, value?: string): number => {
        switch (filterType) {
            case 'category':
                return value ? beverages.filter(b => b.category === value).length : 0;
            case 'available':
                return beverages.filter(b => b.available === true).length;
            case 'popular':
                return beverages.filter(b => b.popular === true).length;
            case 'ecoFriendly':
                return beverages.filter(b => b.ecoFriendly === true).length;
            default:
                return 0;
        }
    }, [beverages]);

    const isCategoryActive = useCallback((category: string): boolean => {
        return activeFilters.category?.includes(category) || false;
    }, [activeFilters.category]);

    const isBooleanFilterActive = useCallback((filterType: 'available' | 'popular' | 'ecoFriendly'): boolean => {
        return activeFilters[filterType] === true;
    }, [activeFilters]);

    const handleRemoveCategoryFilter = useCallback((category: string) => {
        const newCategories = activeFilters.category.filter(c => c !== category);
        onFilterChange({
            ...activeFilters,
            category: newCategories,
        });
    }, [activeFilters, onFilterChange]);

    const handleRemoveBooleanFilter = useCallback((filterType: 'available' | 'popular' | 'ecoFriendly') => {
        onFilterChange({
            ...activeFilters,
            [filterType]: null,
        });
    }, [activeFilters, onFilterChange]);

    return {
        categories,
        handleCategoryFilter,
        handleBooleanFilter,
        handleRemoveCategoryFilter,
        handleRemoveBooleanFilter,
        getFilterCount,
        isCategoryActive,
        isBooleanFilterActive,
    };
};
