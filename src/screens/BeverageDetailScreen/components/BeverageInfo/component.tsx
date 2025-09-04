import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './styles';
import { BeverageInfoProps } from './types';

const BeverageInfo: React.FC<BeverageInfoProps> = ({ beverage }) => {
    const renderBadges = () => {
        const badges = [];

        if (beverage.category) {
            badges.push(
                <View key="category" style={[styles.badge, styles.categoryBadge]}>
                    <Text style={styles.badgeText}>{beverage.category}</Text>
                </View>
            );
        }

        if (beverage.popular) {
            badges.push(
                <View key="popular" style={[styles.badge, styles.popularBadge]}>
                    <Text style={styles.badgeText}>Popular</Text>
                </View>
            );
        }

        if (beverage.ecoFriendly) {
            badges.push(
                <View key="eco-friendly" style={[styles.badge, styles.ecoFriendlyBadge]}>
                    <Text style={styles.badgeText}>Eco-Friendly</Text>
                </View>
            );
        }

        return badges;
    };

    return (
        <View style={styles.container}>
            <View style={styles.sectionContainer}>
                <Text style={styles.sectionTitle}>Description</Text>
                <Text style={styles.description}>{beverage.description}</Text>
            </View>

            {(beverage.category || beverage.popular || beverage.ecoFriendly) && (
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>Features</Text>
                    <View style={styles.badgesContainer}>
                        {renderBadges()}
                    </View>
                </View>
            )}

            {beverage.ingredients && beverage.ingredients.length > 0 && (
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>Ingredients</Text>
                    <View style={styles.ingredientsList}>
                        {beverage.ingredients.map((ingredient, index) => (
                            <Text key={index} style={styles.ingredientItem}>
                                • {ingredient}
                            </Text>
                        ))}
                    </View>
                </View>
            )}

            {beverage.nutritionalInfo && (
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>Nutritional Information</Text>
                    <View style={styles.nutritionalContainer}>
                        {beverage.nutritionalInfo.calories && (
                            <View style={styles.nutritionalRow}>
                                <Text style={styles.nutritionalLabel}>Calories</Text>
                                <Text style={styles.nutritionalValue}>
                                    {beverage.nutritionalInfo.calories} kcal
                                </Text>
                            </View>
                        )}
                        {beverage.nutritionalInfo.sugar && (
                            <View style={styles.nutritionalRow}>
                                <Text style={styles.nutritionalLabel}>Sugar</Text>
                                <Text style={styles.nutritionalValue}>
                                    {beverage.nutritionalInfo.sugar}
                                </Text>
                            </View>
                        )}
                        {beverage.nutritionalInfo.carbs && (
                            <View style={styles.nutritionalRow}>
                                <Text style={styles.nutritionalLabel}>Carbohydrates</Text>
                                <Text style={styles.nutritionalValue}>
                                    {beverage.nutritionalInfo.carbs}
                                </Text>
                            </View>
                        )}
                    </View>
                </View>
            )}
        </View>
    );
};

export default BeverageInfo;
