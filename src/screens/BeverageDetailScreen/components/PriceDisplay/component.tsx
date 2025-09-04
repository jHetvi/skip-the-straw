import React from 'react';
import { View, Text } from 'react-native';
import { styles } from './styles';
import { PriceDisplayProps } from './types';

const PriceDisplay: React.FC<PriceDisplayProps> = ({
    totalPrice,
    testID = 'priceDisplay'
}) => {
    return (
        <View
            style={styles.priceContainer}
            testID={testID}
            accessibilityLabel={`Total price: $${totalPrice.toFixed(2)}`}
        >
            <Text style={styles.totalLabel}>Total:</Text>
            <Text
                style={styles.totalPrice}
                testID="totalPriceText"
            >
                ${totalPrice.toFixed(2)}
            </Text>
        </View>
    );
};

export default PriceDisplay;
