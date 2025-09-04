import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import { CartItemProps } from './types';
import { TEST_IDS, UI_TEXT } from './constants';
import { useCartItem } from './hook';

const CartItemComponent: React.FC<CartItemProps> = (props) => {
    const { item, style } = props;
    const { id, name, price, quantity, sizeName } = item;
    const { handleIncrease, handleDecrease, handleRemove } = useCartItem(props);

    return (
        <View
            style={[styles.container, style]}
            testID={`${TEST_IDS.CART_ITEM}-${id}`}
            accessibilityLabel={`${name}, ${sizeName || ''}, quantity ${quantity}, total price $${(price * quantity).toFixed(2)}`}
        >
            <View style={styles.details}>
                <Text style={styles.name}>{name}</Text>
                {sizeName && <Text style={styles.size}>{sizeName}</Text>}
                <Text style={styles.price}>${price.toFixed(2)}</Text>
            </View>

            <View style={styles.controls}>
                <View style={styles.quantityControls}>
                    <TouchableOpacity
                        style={styles.quantityButton}
                        onPress={handleDecrease}
                        disabled={quantity <= 1}
                        accessibilityLabel="Decrease quantity"
                        accessibilityHint="Decreases the quantity of this item by 1"
                        testID={`${TEST_IDS.DECREASE_BUTTON}-${id}`}
                    >
                        <Text style={styles.quantityButtonText}>{UI_TEXT.MINUS}</Text>
                    </TouchableOpacity>

                    <Text
                        style={styles.quantity}
                        accessibilityLabel={`Quantity ${quantity}`}
                    >
                        {quantity}
                    </Text>

                    <TouchableOpacity
                        style={styles.quantityButton}
                        onPress={handleIncrease}
                        accessibilityLabel="Increase quantity"
                        accessibilityHint="Increases the quantity of this item by 1"
                        testID={`${TEST_IDS.INCREASE_BUTTON}-${id}`}
                    >
                        <Text style={styles.quantityButtonText}>{UI_TEXT.PLUS}</Text>
                    </TouchableOpacity>
                </View>

                <TouchableOpacity
                    style={styles.removeButton}
                    onPress={handleRemove}
                    accessibilityLabel="Remove item"
                    accessibilityHint="Removes this item from your cart"
                    testID={`${TEST_IDS.REMOVE_BUTTON}-${id}`}
                >
                    <Text style={styles.removeButtonText}>{UI_TEXT.REMOVE}</Text>
                </TouchableOpacity>
            </View>

            <Text
                style={styles.totalPrice}
                accessibilityLabel={`Total: $${(price * quantity).toFixed(2)}`}
            >
                ${(price * quantity).toFixed(2)}
            </Text>
        </View>
    );
};

export default CartItemComponent;
