import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { styles } from './styles';
import { EmptyCartViewProps } from './types';

const EmptyCartView: React.FC<EmptyCartViewProps> = ({
    navigation,
    testID = 'emptyCartView'
}) => {
    return (
        <View
            style={styles.container}
            testID={testID}
        >
            <Text
                style={styles.emptyText}
                accessibilityLabel="Your cart is empty"
            >
                Your cart is empty
            </Text>
            <TouchableOpacity
                style={styles.shopButton}
                onPress={() => navigation.navigate('Home')}
                accessibilityLabel="Shop Now button"
                accessibilityHint="Navigate to the home screen to shop"
                testID="shopNowButton"
            >
                <Text style={styles.shopButtonText}>Shop Now</Text>
            </TouchableOpacity>
        </View>
    );
};

export default EmptyCartView;
