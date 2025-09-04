import React from 'react';
import { Animated, Text, TouchableOpacity, View } from 'react-native';
import { AnimatedBeverageCardProps } from './types';
import { useAnimatedBeverageCard } from './hook';
import { TEST_IDS } from './constants';
import { beverageCardStyles } from './styles';

const AnimatedBeverageCard: React.FC<AnimatedBeverageCardProps> = ({
    beverage,
    onSelect,
    isGridItem = false,
    style,
    testID = TEST_IDS.BEVERAGE_CARD,
    delay = 0,
}) => {
    const { imageSource, animationStyle, isEcoFriendly } = useAnimatedBeverageCard(beverage, delay);

    const isAvailable = beverage.available !== false;

    const handlePress = () => {
        if (isAvailable) {
            onSelect(beverage);
        }
    };

    return (
        <Animated.View
            style={[
                beverageCardStyles.card,
                isGridItem ? beverageCardStyles.gridCard : null,
                !isAvailable && beverageCardStyles.unavailableCard,
                style,
                animationStyle
            ]}
            testID={testID}
        >
            <TouchableOpacity
                onPress={handlePress}
                style={beverageCardStyles.touchableContainer}
                activeOpacity={isAvailable ? 0.7 : 1}
                disabled={!isAvailable}
            >
                <Animated.Image
                    source={imageSource}
                    style={[
                        beverageCardStyles.image,
                        isGridItem && beverageCardStyles.gridImage,
                        !isAvailable && beverageCardStyles.unavailableImage
                    ]}
                    resizeMode="cover"
                    testID={TEST_IDS.BEVERAGE_IMAGE}
                />
                {isEcoFriendly && (
                    <View style={beverageCardStyles.ecoFriendlyContainer}>
                        <Text style={beverageCardStyles.ecoFriendlyText}>Eco-friendly</Text>
                    </View>
                )}

                {beverage.category && (
                    <View style={beverageCardStyles.categoryContainer}>
                        <Text style={beverageCardStyles.categoryText}>{beverage.category}</Text>
                    </View>
                )}

                <View style={beverageCardStyles.contentContainer}>
                    <Text
                        style={[
                            beverageCardStyles.title,
                            !isAvailable && beverageCardStyles.unavailableText
                        ]}
                        numberOfLines={1}
                        ellipsizeMode="tail"
                        testID={TEST_IDS.BEVERAGE_NAME}
                    >
                        {beverage.name}
                    </Text>
                    <Text
                        style={[
                            beverageCardStyles.description,
                            !isAvailable && beverageCardStyles.unavailableText
                        ]}
                        numberOfLines={2}
                        ellipsizeMode="tail"
                    >
                        {beverage.description}
                    </Text>

                    {!isAvailable && (
                        <Text style={beverageCardStyles.unavailableLabel}>
                            Currently Unavailable
                        </Text>
                    )}

                    <View style={beverageCardStyles.priceContainer}>
                        <Text
                            style={[
                                beverageCardStyles.price,
                                !isAvailable && beverageCardStyles.unavailableText
                            ]}
                            testID={TEST_IDS.PRICE}
                        >
                            ${beverage.price.toFixed(2)}
                        </Text>
                    </View>
                </View>
            </TouchableOpacity>
        </Animated.View>
    );
};

export default React.memo(AnimatedBeverageCard, (prevProps, nextProps) => {
    const prevBev = prevProps.beverage;
    const nextBev = nextProps.beverage;

    return (
        prevBev.id === nextBev.id &&
        prevBev.name === nextBev.name &&
        prevBev.price === nextBev.price &&
        prevBev.description === nextBev.description &&
        prevBev.available === nextBev.available &&
        prevBev.ecoFriendly === nextBev.ecoFriendly &&
        prevBev.category === nextBev.category &&
        prevProps.isGridItem === nextProps.isGridItem &&
        prevProps.delay === nextProps.delay
    );
});
