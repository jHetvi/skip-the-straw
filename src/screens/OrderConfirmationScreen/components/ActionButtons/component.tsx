import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { UI_TEXT, TEST_IDS } from '../../constants';
import { styles } from './styles';
import { ActionButtonsProps } from './types';

export const ActionButtons = ({
    onContinueShopping,
    testID = TEST_IDS.BUTTONS_CONTAINER
}: ActionButtonsProps) => {
    return (
        <View style={styles.buttonContainer} testID={testID}>
            <TouchableOpacity
                style={[styles.button, styles.primaryButton]}
                onPress={onContinueShopping}
            >
                <Text style={styles.primaryButtonText}>{UI_TEXT.CONTINUE_SHOPPING}</Text>
            </TouchableOpacity>
        </View>
    );
};

export default ActionButtons;
