import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { styles } from './styles';
import { AddToCartButtonProps } from './types';

export const AddToCartButton: React.FC<AddToCartButtonProps> = ({
    onPress,
    testID = 'addToCartButton'
}) => {
    return (
        <TouchableOpacity
            style={styles.addToCartButton}
            onPress={onPress}
            accessibilityLabel="Add to Cart"
            accessibilityHint="Adds the selected item to your shopping cart"
            testID={testID}
        >
            <Text style={styles.addToCartButtonText}>Add to Cart</Text>
        </TouchableOpacity>
    );
};

export default AddToCartButton;
