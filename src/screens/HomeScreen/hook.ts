import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { HomeScreenNavigationProp } from './types';
import { FilterType } from './components/SearchBar/types';
import { clearBeverageCache, ExtendedBeverage, fetchBeverageById, fetchBeverages } from '../../api';

const LAYOUT_PREFERENCE_KEY = '@LemonadeApp:layoutPreference';
export const useLayoutPreference = (defaultIsGridView = false) => {
    const [isGridView, setIsGridView] = useState(defaultIsGridView);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadSavedPreference = async (): Promise<void> => {
            try {
                const savedPreference = await AsyncStorage.getItem(LAYOUT_PREFERENCE_KEY);
                if (savedPreference !== null) {
                    setIsGridView(JSON.parse(savedPreference));
                }
            } catch (error) {
                console.error('Error loading layout preference:', error);
            } finally {
                setIsLoading(false);
            }
        };

        loadSavedPreference();
    }, []);

    const toggleViewMode = useCallback(async (): Promise<void> => {
        const newMode = !isGridView;
        setIsGridView(newMode);

        try {
            await AsyncStorage.setItem(LAYOUT_PREFERENCE_KEY, JSON.stringify(newMode));
        } catch (error) {
            console.error('Error saving layout preference:', error);
        }
    }, [isGridView]);

    const setViewMode = useCallback(async (gridMode: boolean): Promise<void> => {
        setIsGridView(gridMode);

        try {
            await AsyncStorage.setItem(LAYOUT_PREFERENCE_KEY, JSON.stringify(gridMode));
        } catch (error) {
            console.error('Error saving layout preference:', error);
        }
    }, []);

    return {
        isGridView,
        isLoading,
        toggleViewMode,
        setViewMode
    };
};

export const useBeverages = () => {
    const [beverages, setBeverages] = useState<ExtendedBeverage[]>([]);
    const [filteredBeverages, setFilteredBeverages] = useState<ExtendedBeverage[]>([]);
    const [filters, setFilters] = useState<FilterType>({
        category: [],
        available: null,
        popular: null,
        ecoFriendly: null,
    });
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [selectedBeverage, setSelectedBeverage] = useState<ExtendedBeverage | null>(null);
    const [initialLoad, setInitialLoad] = useState<boolean>(true);

    const applyFilters = useCallback((beveragesData: ExtendedBeverage[], filtersData: FilterType) => {
        let filtered = [...beveragesData];

        if (filtersData.category && filtersData.category.length > 0) {
            filtered = filtered.filter(beverage =>
                filtersData.category.includes(beverage.category)
            );
        }

        if (filtersData.available === true) {
            filtered = filtered.filter(beverage => beverage.available === true);
        }

        if (filtersData.popular === true) {
            filtered = filtered.filter(beverage => beverage.popular === true);
        }

        if (filtersData.ecoFriendly === true) {
            filtered = filtered.filter(beverage => beverage.ecoFriendly === true);
        }

        return filtered;
    }, []);

    const handleFilterChange = useCallback((newFilters: FilterType) => {
        setFilters(newFilters);
        const filtered = applyFilters(beverages, newFilters);
        setFilteredBeverages(filtered);
    }, [beverages, applyFilters]);

    const loadBeverages = useCallback(async (forceRefresh: boolean = false) => {
        if (initialLoad || forceRefresh) {
            setLoading(true);
        }

        setError(null);

        try {
            if (forceRefresh) {
                clearBeverageCache();
            }

            const data = await fetchBeverages();
            setBeverages(data);

            const hasActiveFilters = filters.category.length > 0 ||
                filters.available !== null ||
                filters.popular !== null ||
                filters.ecoFriendly !== null;

            if (!hasActiveFilters) {
                setFilteredBeverages(data);
            } else {
                const filtered = applyFilters(data, filters);
                setFilteredBeverages(filtered);
            }

            if (initialLoad) {
                setInitialLoad(false);
            }
        } catch (err) {
            console.error('Error fetching beverages:', err);
            setError('Failed to load beverages. Please try again later.');
        } finally {
            setLoading(false);
        }
    }, [initialLoad, applyFilters, filters]);

    const refreshBeverages = useCallback(async () => {
        await loadBeverages(true);
    }, [loadBeverages]);

    const loadBeverageById = useCallback(async (id: string): Promise<ExtendedBeverage | null> => {
        setLoading(true);
        setError(null);
        try {
            const data = await fetchBeverageById(id);
            setSelectedBeverage(data);
            return data;
        } catch (err) {
            console.error('Error fetching beverage:', err);
            setError('Failed to load beverage details. Please try again later.');
            return null;
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        clearBeverageCache();
        loadBeverages();
    }, [loadBeverages]);

    useEffect(() => {
        const filtered = applyFilters(beverages, filters);
        setFilteredBeverages(filtered);
    }, [beverages, filters, applyFilters]);

    return {
        beverages,
        filteredBeverages,
        filters,
        loading,
        error,
        selectedBeverage,
        loadBeverages: refreshBeverages,
        loadBeverageById,
        setSelectedBeverage,
        handleFilterChange,
    };
};

export const useHomeScreen = (navigation: HomeScreenNavigationProp) => {
    const {
        loading,
        error,
        beverages,
        filteredBeverages,
        filters,
        loadBeverages,
        handleFilterChange,
    } = useBeverages();
    const { isGridView, toggleViewMode } = useLayoutPreference(false);

    const handleSelectBeverage = useCallback((beverage: ExtendedBeverage) => {
        navigation.navigate('BeverageDetail', { beverage });
    }, [navigation]);

    const handleCartPress = useCallback(() => {
        navigation.navigate('Cart');
    }, [navigation]);

    return {
        beverages,
        filteredBeverages,
        filters,
        loading,
        error,
        loadBeverages,
        isGridView,
        toggleViewMode,
        handleSelectBeverage,
        handleCartPress,
        handleFilterChange,
    };
};
