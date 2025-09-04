import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import { QuantitySelectorProps } from './types';
import { MIN_QUANTITY } from '../../constants';

const QuantitySelector: React.FC<QuantitySelectorProps> = ({
    quantity,
    onIncrease,
    onDecrease,
    minQuantity = MIN_QUANTITY,
    testID = 'quantitySelector',
}) => {
    return (
        <View style={styles.quantityContainer} testID={testID}>
            <TouchableOpacity
                style={styles.quantityButton}
                onPress={onDecrease}
                disabled={quantity <= minQuantity}
                accessibilityLabel="Decrease quantity"
                accessibilityHint="Decreases the quantity by 1"
                testID="decreaseQuantityButton"
            >
                <Text style={styles.quantityButtonText}>-</Text>
            </TouchableOpacity>

            <Text
                style={styles.quantityText}
                accessibilityLabel={`Quantity: ${quantity}`}
            >
                {quantity}
            </Text>

            <TouchableOpacity
                style={styles.quantityButton}
                onPress={onIncrease}
                accessibilityLabel="Increase quantity"
                accessibilityHint="Increases the quantity by 1"
                testID="increaseQuantityButton"
            >
                <Text style={styles.quantityButtonText}>+</Text>
            </TouchableOpacity>
        </View>
    );
};

export default QuantitySelector;
