import React from 'react';
import { View, Text, Image, ScrollView, ActivityIndicator } from 'react-native';
import { styles } from './styles';
import { BeverageDetailScreenProps } from './types';
import { useBeverageDetail } from './hook';
import {
    SizeSelector,
    QuantitySelector,
    PriceDisplay,
    AddToCartButton
} from './components';
import { Header, SafeArea, BackButton } from '../../shared/components';

const BeverageDetailScreen: React.FC<BeverageDetailScreenProps> = ({ route, navigation }) => {
    const { beverage: routeBeverage } = route.params;

    const {
        selectedSize,
        quantity,
        handleSelectSize,
        increaseQuantity,
        decreaseQuantity,
        handleAddToCart,
        calculateTotalPrice,
        navigateToCart,
        beverage,
        loading,
        error,
        handleGoBack
    } = useBeverageDetail(routeBeverage, navigation);

    if (loading) {
        return (
            <SafeArea style={styles.container}>
                <Header
                    title="Loading..."
                    showCartButton
                    LeftComponent={() => <BackButton onPress={handleGoBack} />}
                />
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#00AA55" />
                </View>
            </SafeArea>
        );
    }

    if (error) {
        return (
            <SafeArea style={styles.container}>
                <Header
                    title="Error"
                    showCartButton
                    LeftComponent={() => <BackButton onPress={handleGoBack} />}
                />
                <View style={styles.errorContainer}>
                    <Text style={styles.errorText}>{error}</Text>
                </View>
            </SafeArea>
        );
    }

    return (
        <SafeArea style={styles.container}>
            <Header
                title={beverage.name}
                showCartButton
                onCartPress={navigateToCart}
                LeftComponent={() => <BackButton onPress={handleGoBack} />}
            />
            <ScrollView
                style={styles.scrollView}
                showsVerticalScrollIndicator={false}
            >
                <Image
                    source={beverage.image}
                    style={styles.image}
                    resizeMode="cover"
                    accessibilityLabel={`Image of ${beverage.name}`}
                    testID="beverageImage"
                />

                <View style={styles.content}>
                    <Text style={styles.description}>{beverage.description}</Text>

                    {(beverage.category || beverage.popular || beverage.ecoFriendly) && (
                        <View style={styles.featuresSection}>
                            <Text style={styles.sectionTitle}>Features</Text>
                            <View style={styles.badgesContainer}>
                                {beverage.category && (
                                    <View style={[styles.badge, styles.categoryBadge]}>
                                        <Text style={styles.badgeText}>{beverage.category}</Text>
                                    </View>
                                )}
                                {beverage.popular && (
                                    <View style={[styles.badge, styles.popularBadge]}>
                                        <Text style={styles.badgeText}>Popular</Text>
                                    </View>
                                )}
                                {beverage.ecoFriendly && (
                                    <View style={[styles.badge, styles.ecoFriendlyBadge]}>
                                        <Text style={styles.badgeText}>Eco-Friendly</Text>
                                    </View>
                                )}
                            </View>
                        </View>
                    )}

                    {beverage.ingredients && beverage.ingredients.length > 0 && (
                        <View style={styles.ingredientsSection}>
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
                        <View style={styles.nutritionalSection}>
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

                    <Text style={styles.sectionTitle}>Select Size</Text>
                    <SizeSelector
                        sizes={beverage.sizes || []}
                        selectedSize={selectedSize}
                        onSelectSize={handleSelectSize}
                    />

                    <Text style={styles.sectionTitle}>Quantity</Text>
                    <QuantitySelector
                        quantity={quantity}
                        onIncrease={increaseQuantity}
                        onDecrease={decreaseQuantity}
                    />

                    <PriceDisplay totalPrice={calculateTotalPrice()} />

                    <AddToCartButton onPress={handleAddToCart} />
                </View>
            </ScrollView>
        </SafeArea>
    );
};

export default BeverageDetailScreen;
