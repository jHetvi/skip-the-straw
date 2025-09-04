import React from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './styles';
import { ContinueShoppingButtonProps } from './types';
import { TEST_IDS, UI_TEXT } from './constants';

const ContinueShoppingButton: React.FC<ContinueShoppingButtonProps> = ({
    onPress,
    style,
    testID = TEST_IDS.CONTINUE_SHOPPING_BUTTON,
}) => {
    return (
        <View style={[styles.container, style]}>
            <TouchableOpacity
                style={styles.button}
                onPress={onPress}
                testID={testID}
                accessibilityLabel={UI_TEXT.CONTINUE_SHOPPING}
                accessibilityHint="Navigate back to the home screen to continue shopping"
            >
                <Ionicons name="arrow-back" size={18} color="white" />
                <Text style={styles.buttonText}>{UI_TEXT.CONTINUE_SHOPPING}</Text>
            </TouchableOpacity>
        </View>
    );
};

export default ContinueShoppingButton;
