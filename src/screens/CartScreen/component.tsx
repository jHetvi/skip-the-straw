import React from 'react';
import { View, FlatList } from 'react-native';
import { styles } from './styles';
import { CartScreenProps } from './types';
import { useCartScreen } from './hook';
import { CartItem, EmptyCartView, ContinueShoppingButton, CheckoutButton } from './components';
import { ACCESSIBILITY_LABELS, HEADER_TITLES, TEST_IDS } from './constants';
import { Header, SafeArea, BackButton } from '../../shared/components';

const CartScreen: React.FC<CartScreenProps> = ({ navigation }) => {
    const {
        cartItems,
        handleUpdateQuantity,
        handleRemoveItem,
        handleContinueShopping,
        handleGoToCheckout,
        handleGoBack
    } = useCartScreen(navigation);

    return (
        <SafeArea
            style={styles.container}
            testID={TEST_IDS.CART}
        >
            <Header
                title={HEADER_TITLES.CART}
                showCartButton={false}
                LeftComponent={() => <BackButton onPress={handleGoBack} />}
            />

            <View style={styles.content}>
                {cartItems.length > 0 ? (
                    <>
                        <FlatList
                            data={cartItems}
                            keyExtractor={item => item.beverage?.id || `item-${Math.random()}`}
                            renderItem={({ item }) => (
                                <CartItem
                                    item={{
                                        id: item.beverage?.id || '',
                                        name: item.beverage?.name || '',
                                        price: item.beverage?.price || 0,
                                        quantity: item.quantity || 0,
                                        sizeName: item.sizeName,
                                        imageUrl: item.beverage?.image
                                    }}
                                    onUpdateQuantity={handleUpdateQuantity}
                                    onRemove={handleRemoveItem}
                                />
                            )}
                            style={styles.list}
                            testID={TEST_IDS.CART_ITEMS_LIST}
                            accessibilityLabel={ACCESSIBILITY_LABELS.CART_ITEMS_LIST}
                        />
                        <View
                            style={styles.buttonContainer}
                            testID={TEST_IDS.BUTTON_CONTAINER}
                            accessibilityLabel={ACCESSIBILITY_LABELS.BUTTON_CONTAINER}
                        >
                            <ContinueShoppingButton
                                onPress={handleContinueShopping}
                                style={styles.navigationButton}
                            />
                            <CheckoutButton
                                onPress={handleGoToCheckout}
                                style={styles.navigationButton}
                            />
                        </View>
                    </>
                ) : (
                    <EmptyCartView
                        navigation={navigation}
                        testID={TEST_IDS.EMPTY_CART_VIEW}
                    />
                )}
            </View>
        </SafeArea>
    );
};

export default CartScreen;
