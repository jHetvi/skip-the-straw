import React from 'react';
import { ScrollView, View } from 'react-native';
import { FilterBadgeListProps } from '../SearchBar/types';
import { TEST_IDS } from './constants';
import { useFilterBadgeList } from './hook';
import { styles } from './styles';
import FilterBadge from './components/FilterBadge';

const FilterBadgeList: React.FC<FilterBadgeListProps> = ({
    beverages,
    onFilterChange,
    activeFilters,
    testID = TEST_IDS.FILTER_BADGE_LIST,
}) => {
    const {
        categories,
        handleCategoryFilter,
        handleBooleanFilter,
        handleRemoveCategoryFilter,
        handleRemoveBooleanFilter,
        getFilterCount,
        isCategoryActive,
        isBooleanFilterActive,
    } = useFilterBadgeList(beverages, activeFilters, onFilterChange);

    return (
        <View style={styles.container} testID={testID}>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
                style={styles.scrollView}
            >
                {categories.map((category) => (
                    <FilterBadge
                        key={category}
                        label={category.charAt(0).toUpperCase() + category.slice(1)}
                        isActive={isCategoryActive(category)}
                        onPress={() => handleCategoryFilter(category)}
                        onRemove={() => handleRemoveCategoryFilter(category)}
                        type="category"
                        count={getFilterCount('category', category)}
                        testID={`${TEST_IDS.CATEGORY_BADGE}_${category}`}
                    />
                ))}

                <FilterBadge
                    label="Available"
                    isActive={isBooleanFilterActive('available')}
                    onPress={() => handleBooleanFilter('available')}
                    onRemove={() => handleRemoveBooleanFilter('available')}
                    type="boolean"
                    count={getFilterCount('available')}
                    testID={TEST_IDS.AVAILABLE_BADGE}
                />

                <FilterBadge
                    label="Popular"
                    isActive={isBooleanFilterActive('popular')}
                    onPress={() => handleBooleanFilter('popular')}
                    onRemove={() => handleRemoveBooleanFilter('popular')}
                    type="boolean"
                    count={getFilterCount('popular')}
                    testID={TEST_IDS.POPULAR_BADGE}
                />

                <FilterBadge
                    label="Eco-Friendly"
                    isActive={isBooleanFilterActive('ecoFriendly')}
                    onPress={() => handleBooleanFilter('ecoFriendly')}
                    onRemove={() => handleRemoveBooleanFilter('ecoFriendly')}
                    type="boolean"
                    count={getFilterCount('ecoFriendly')}
                    testID={TEST_IDS.ECO_FRIENDLY_BADGE}
                />
            </ScrollView>
        </View>
    );
};

export default FilterBadgeList;
