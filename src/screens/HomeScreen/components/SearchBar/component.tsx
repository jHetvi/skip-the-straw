import React from 'react';
import {
    View,
    TouchableOpacity,
    TouchableWithoutFeedback,
    TextInput,
    ScrollView,
    Animated,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../../../res';
import { ExtendedBeverage } from '../../../../api';
import { TEST_IDS, UI_TEXT } from './constants';
import { useSearchBar } from './hook';
import { styles } from './styles';
import { SearchBarProps } from './types';
import FilterBadgeList from '../FilterBadgeList';

const SearchBar: React.FC<SearchBarProps> = ({
    beverages,
    onBeverageSelect,
    onFilterChange,
    activeFilters,
    isGridView,
    onToggleView,
    testID = TEST_IDS.SEARCH_BAR,
}) => {
    const {
        isExpanded,
        searchQuery,
        suggestions,
        animationValue,
        handleSearchToggle,
        handleSearchChange,
        handleSuggestionSelect,
        handleClearSearch,
        handleCloseSearch,
        searchInputRef,
    } = useSearchBar(beverages, onBeverageSelect);

    return (
        <View style={styles.container} testID={testID}>
            <View style={styles.searchRow}>
                <Animated.View
                    style={[
                        styles.searchContainer,
                        {
                            width: animationValue.interpolate({
                                inputRange: [0, 1],
                                outputRange: [40, 280],
                            }),
                        },
                    ]}
                >
                    {!isExpanded ? (
                        <TouchableOpacity
                            style={styles.searchIconButton}
                            onPress={handleSearchToggle}
                            testID={TEST_IDS.SEARCH_ICON}
                        >
                            <Ionicons name="search" size={20} color={COLORS.primary} />
                        </TouchableOpacity>
                    ) : (
                        <View style={styles.searchInputContainer}>
                            <TextInput
                                ref={searchInputRef}
                                style={styles.searchInput}
                                placeholder={UI_TEXT.SEARCH_PLACEHOLDER}
                                placeholderTextColor={COLORS.textMedium}
                                value={searchQuery}
                                onChangeText={handleSearchChange}
                                autoFocus={true}
                                testID={TEST_IDS.SEARCH_INPUT}
                            />
                            {searchQuery.length > 0 && (
                                <TouchableOpacity
                                    style={styles.clearButton}
                                    onPress={handleClearSearch}
                                    testID={TEST_IDS.CLEAR_BUTTON}
                                >
                                    <Ionicons name="close-circle" size={18} color={COLORS.textMedium} />
                                </TouchableOpacity>
                            )}
                            <TouchableOpacity
                                style={styles.closeButton}
                                onPress={handleCloseSearch}
                                testID={TEST_IDS.CLOSE_BUTTON}
                            >
                                <Ionicons name="close" size={20} color={COLORS.primary} />
                            </TouchableOpacity>
                        </View>
                    )}
                </Animated.View>
                <TouchableOpacity
                    style={styles.viewToggleButton}
                    onPress={onToggleView}
                    testID={TEST_IDS.VIEW_TOGGLE}
                >
                    <Ionicons
                        name={isGridView ? "list" : "grid"}
                        size={22}
                        color={COLORS.primary}
                    />
                </TouchableOpacity>
            </View>

            <FilterBadgeList
                beverages={beverages}
                onFilterChange={onFilterChange}
                activeFilters={activeFilters}
                testID={TEST_IDS.FILTER_BADGES}
            />

            {isExpanded && (
                <>
                    <TouchableWithoutFeedback onPress={handleCloseSearch}>
                        <Animated.View
                            style={[
                                styles.backdrop,
                                {
                                    opacity: animationValue.interpolate({
                                        inputRange: [0, 1],
                                        outputRange: [0, 1],
                                    }),
                                },
                            ]}
                        />
                    </TouchableWithoutFeedback>
                    {searchQuery.length >= 3 && suggestions.length > 0 && (
                        <Animated.View
                            style={[
                                styles.suggestionsContainer,
                                {
                                    opacity: animationValue,
                                    transform: [{
                                        translateY: animationValue.interpolate({
                                            inputRange: [0, 1],
                                            outputRange: [-10, 0],
                                        }),
                                    }],
                                },
                            ]}
                            testID={TEST_IDS.SUGGESTIONS_CONTAINER}
                        >
                            <ScrollView
                                style={styles.suggestionsList}
                                keyboardShouldPersistTaps="handled"
                                showsVerticalScrollIndicator={false}
                            >
                                {suggestions.slice(0, 3).map((beverage: ExtendedBeverage, index: number) => (
                                    <TouchableOpacity
                                        key={beverage.id}
                                        style={[
                                            styles.suggestionItem,
                                            index === suggestions.length - 1 && styles.lastSuggestionItem,
                                        ]}
                                        onPress={() => handleSuggestionSelect(beverage)}
                                        testID={`${TEST_IDS.SUGGESTION_ITEM}_${index}`}
                                    >
                                        <View style={styles.suggestionContent}>
                                            <Ionicons
                                                name="cafe"
                                                size={16}
                                                color={COLORS.textMedium}
                                                style={styles.suggestionIcon}
                                            />
                                            <Animated.Text style={styles.suggestionText}>
                                                {beverage.name}
                                            </Animated.Text>
                                        </View>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        </Animated.View>
                    )}
                </>
            )}
        </View>
    );
};

export default SearchBar;