import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, ListRenderItemInfo, RefreshControl, Text, TouchableOpacity, View } from 'react-native';
import { BeverageListProps } from './types';
import { MESSAGES, TEST_IDS } from './constants';
import { getAccessibilityProps } from '../../../../utils/accessibility';
import { Beverage } from './types';
import AnimatedBeverageCard from './components/AnimatedBeverageCard';

import { arePropsEqual } from './utils';
import { beverageListStyles } from './styles';
import { COLORS } from '../../../../res';

const BeverageListComponent: React.FC<BeverageListProps> = ({
    beverages,
    loading,
    error,
    onRefresh,
    isGridView,
    style,
    testID,
    onSelectBeverage,
}) => {

    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsReady(true);
        }, 100);
        return () => clearTimeout(timer);
    }, []);


    const renderBeverageItem = useCallback(({ item, index }: ListRenderItemInfo<Beverage | null>) => {
        if (!item) {
            return <View style={beverageListStyles.emptyGridItem} />;
        }

        const animationDelay = isReady ? Math.min(index % 10, 3) * 50 : 0;

        return (
            <AnimatedBeverageCard
                beverage={item}
                onSelect={onSelectBeverage}
                isGridItem={isGridView}
                delay={animationDelay}
                testID={`beverage-${item.id}`}
            />
        );
    }, [onSelectBeverage, isGridView, isReady]);

    const keyExtractor = useCallback((item: Beverage | null, index: number) =>
        item ? item.id.toString() : `empty-${index}`, []);

    const gridData = useMemo((): (Beverage | null)[] => {
        if (!isGridView) return beverages;

        const data: (Beverage | null)[] = [...beverages];
        if (data.length % 2 !== 0) {
            data.push(null);
        }
        return data;
    }, [beverages, isGridView]);

    const getItemLayout = useCallback((data: (Beverage | null)[] | null | undefined, index: number) => {
        const itemHeight = 120;
        return {
            length: itemHeight,
            offset: itemHeight * index,
            index,
        };
    }, []);

    const contentContainerStyle = useMemo(
        () => [
            beverageListStyles.listContainer,
            isGridView && beverageListStyles.gridContainer,
            style
        ],
        [style, isGridView]
    );

    const ListFooterComponent = useMemo(
        () =>
            loading ? (
                <View
                    style={beverageListStyles.loadingContainer}
                    testID={TEST_IDS.LOADING_VIEW}
                >
                    <ActivityIndicator size="large" color={COLORS.primary} />
                </View>
            ) : null,
        [loading]
    );

    if (error) {
        return (
            <View
                style={[beverageListStyles.centered, style]}
                {...getAccessibilityProps('Error loading beverages', 'Tap to retry loading beverages')}
            >
                <Text style={beverageListStyles.errorText}>{error}</Text>
                <TouchableOpacity
                    style={beverageListStyles.actionButton}
                    onPress={onRefresh}
                    {...getAccessibilityProps('Try Again', 'Tap to reload the beverage list')}
                >
                    <Text style={beverageListStyles.subText}>Try Again</Text>
                </TouchableOpacity>
            </View>
        );
    }

    if (!loading && beverages.length === 0) {
        return (
            <View
                style={[beverageListStyles.centered, style]}
                {...getAccessibilityProps('No beverages available', 'The beverage list is currently empty')}
            >
                <Text style={beverageListStyles.emptyText}>No beverages available.</Text>
            </View>
        );
    }

    return (
        <FlatList
            data={gridData}
            keyExtractor={keyExtractor}
            renderItem={renderBeverageItem}
            contentContainerStyle={contentContainerStyle}
            numColumns={isGridView ? 2 : 1}
            key={isGridView ? 'grid' : 'list'}
            refreshControl={
                <RefreshControl
                    refreshing={loading || false}
                    onRefresh={onRefresh}
                    colors={[COLORS.primary]}
                    tintColor={COLORS.primary}
                    {...getAccessibilityProps(
                        loading ? MESSAGES.LOADING : MESSAGES.PULL_TO_REFRESH
                    )}
                />
            }
            testID={testID}
            ListFooterComponent={ListFooterComponent}
            showsVerticalScrollIndicator={false}
            {...getAccessibilityProps(MESSAGES.LIST_LABEL, MESSAGES.LIST_HINT)}
            removeClippedSubviews={true}
            maxToRenderPerBatch={isGridView ? 4 : 6}
            windowSize={isGridView ? 5 : 7}
            updateCellsBatchingPeriod={50}
            initialNumToRender={isGridView ? 4 : 6}
            getItemLayout={!isGridView ? getItemLayout : undefined}
            legacyImplementation={false}
            disableVirtualization={false}
            maintainVisibleContentPosition={{
                minIndexForVisible: 0,
            }}
            keyboardShouldPersistTaps="handled"
        />
    );
}


export const BeverageList = React.memo(BeverageListComponent, arePropsEqual);
export default BeverageList;
