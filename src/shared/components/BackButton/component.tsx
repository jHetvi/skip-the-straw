import React from 'react';
import { TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './styles';
import { BackButtonProps } from './types';
import { TEST_IDS } from './constants';

const BackButton: React.FC<BackButtonProps> = ({
    onPress,
    testID = TEST_IDS.BACK_BUTTON
}) => {
    return (
        <TouchableOpacity 
            onPress={onPress} 
            style={styles.backButton}
            testID={testID}
            accessibilityLabel="Go back"
            accessibilityRole="button"
        >
            <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
    );
};

export default BackButton;
