import { useState, useRef, useCallback, useMemo } from 'react';
import { Animated, TextInput } from 'react-native';
import { ExtendedBeverage } from '../../../../api';
import { ANIMATION_CONFIG } from './constants';

export const useSearchBar = (
    beverages: ExtendedBeverage[],
    onBeverageSelect: (beverage: ExtendedBeverage) => void
) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const animationValue = useRef(new Animated.Value(0)).current;
    const searchInputRef = useRef<TextInput>(null);

    const suggestions = useMemo(() => {
        if (searchQuery.length < 3) return [];

        const query = searchQuery.toLowerCase().trim();
        return beverages.filter(beverage =>
            beverage.name.toLowerCase().includes(query) ||
            beverage.category.toLowerCase().includes(query) ||
            beverage.description.toLowerCase().includes(query)
        ).sort((a, b) => {
            const aNameMatch = a.name.toLowerCase().startsWith(query);
            const bNameMatch = b.name.toLowerCase().startsWith(query);

            if (aNameMatch && !bNameMatch) return -1;
            if (!aNameMatch && bNameMatch) return 1;

            if (a.popular && !b.popular) return -1;
            if (!a.popular && b.popular) return 1;

            return a.name.localeCompare(b.name);
        });
    }, [beverages, searchQuery]);

    const handleSearchToggle = useCallback(() => {
        const newIsExpanded = !isExpanded;
        setIsExpanded(newIsExpanded);

        Animated.timing(animationValue, {
            toValue: newIsExpanded ? 1 : 0,
            duration: ANIMATION_CONFIG.DURATION,
            useNativeDriver: false,
        }).start(() => {
            if (newIsExpanded) {
                searchInputRef.current?.focus();
            } else {
                setSearchQuery('');
            }
        });
    }, [isExpanded, animationValue]);

    const handleSearchChange = useCallback((text: string) => {
        setSearchQuery(text);
    }, []);

    const handleSuggestionSelect = useCallback((beverage: ExtendedBeverage) => {
        setSearchQuery('');
        setIsExpanded(false);
        animationValue.setValue(0);
        onBeverageSelect(beverage);
    }, [animationValue, onBeverageSelect]);

    const handleClearSearch = useCallback(() => {
        setSearchQuery('');
        searchInputRef.current?.focus();
    }, []);

    const handleCloseSearch = useCallback(() => {
        searchInputRef.current?.blur();
        setSearchQuery('');
        setIsExpanded(false);

        Animated.timing(animationValue, {
            toValue: 0,
            duration: ANIMATION_CONFIG.DURATION,
            useNativeDriver: false,
        }).start();
    }, [animationValue]);

    return {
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
    };
};
