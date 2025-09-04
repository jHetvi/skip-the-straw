import React from 'react';
import { BeverageList, SearchBar } from './components';
import { useHomeScreen } from './hook';
import { styles } from './styles';
import { HomeScreenProps } from './types';
import { TEST_IDS, UI_TEXT } from './constants';
import { Header, SafeArea } from '../../shared/components';

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
    const {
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
    } = useHomeScreen(navigation);

    const hasActiveFilters = filters.category.length > 0 ||
        filters.available !== null ||
        filters.popular !== null ||
        filters.ecoFriendly !== null;

    const beveragesToShow = hasActiveFilters ? filteredBeverages : beverages;

    return (
        <SafeArea
            style={styles.container}
            testID={TEST_IDS.HOME_SCREEN}
            edges={['top', 'left', 'right']}
        >
            <Header
                title={UI_TEXT.HEADER_TITLE}
                showCartButton
                onCartPress={handleCartPress}
            />

            <SearchBar
                beverages={beverages}
                onBeverageSelect={handleSelectBeverage}
                onFilterChange={handleFilterChange}
                activeFilters={filters}
                isGridView={isGridView}
                onToggleView={toggleViewMode}
            />
            <BeverageList
                loading={loading}
                error={error}
                beverages={beveragesToShow}
                onRefresh={loadBeverages}
                onSelectBeverage={handleSelectBeverage}
                isGridView={isGridView}
                testID={TEST_IDS.BEVERAGES_LIST}
            />
        </SafeArea>
    );
};

export default HomeScreen;